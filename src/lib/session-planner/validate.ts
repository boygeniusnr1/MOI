export const SESSION_COUNT = 4;

export type SpreadsheetRow = {
  rowNumber: number;
  firstName: string;
  lastName: string;
  sessions: string[];
};

export type SessionPlannerIssue = {
  rowNumber: number;
  participantName: string;
  severity: 'error' | 'warning';
  message: string;
  field?: string;
};

export type SessionPlannerResult = {
  validRows: SpreadsheetRow[];
  removedRows: SpreadsheetRow[];
  issues: SessionPlannerIssue[];
  hasErrors: boolean;
};

const whitespacePattern = /\s+/g;
const partPattern = /^(.*?)(?:\s+|-|_)?([ab])$/i;
const namePartPattern = /(^|[\s'-])([\p{L}])/gu;

export function cleanCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim().replace(whitespacePattern, ' ');
}

export function formatName(value: unknown): string {
  return cleanCell(value)
    .toLocaleLowerCase()
    .replace(namePartPattern, (_match, prefix: string, letter: string) => `${prefix}${letter.toLocaleUpperCase()}`);
}

export function normalizeName(firstName: string, lastName: string): string {
  return `${cleanCell(firstName)} ${cleanCell(lastName)}`.trim().toLocaleLowerCase();
}

export function participantName(row: SpreadsheetRow): string {
  return `${cleanCell(row.firstName)} ${cleanCell(row.lastName)}`.trim() || `Row ${row.rowNumber}`;
}

export function hasAnySession(row: SpreadsheetRow): boolean {
  return row.sessions.some((session) => cleanCell(session).length > 0);
}

export function normalizeUploadedRows(rows: unknown[][]): SpreadsheetRow[] {
  return rows.map((row, index) => ({
    rowNumber: index + 2,
    firstName: formatName(row[0]),
    lastName: formatName(row[1]),
    sessions: Array.from({ length: SESSION_COUNT }, (_, sessionIndex) => cleanCell(row[sessionIndex + 2])),
  }));
}

function getSessionPart(session: string): { base: string; part: 'A' | 'B' } | null {
  const match = cleanCell(session).match(partPattern);
  if (!match) return null;

  const base = cleanCell(match[1]).toLocaleLowerCase();
  const part = match[2].toUpperCase() as 'A' | 'B';

  if (!base) return null;
  return { base, part };
}

export function validateSessionPlannerRows(rows: SpreadsheetRow[]): SessionPlannerResult {
  const validRows = rows.filter(hasAnySession);
  const removedRows = rows.filter((row) => !hasAnySession(row));
  const issues: SessionPlannerIssue[] = [];
  const seenNames = new Map<string, SpreadsheetRow>();

  validRows.forEach((row) => {
    const name = participantName(row);
    const normalizedName = normalizeName(row.firstName, row.lastName);

    if (!row.firstName || !row.lastName) {
      issues.push({
        rowNumber: row.rowNumber,
        participantName: name,
        severity: 'error',
        message: 'Each kept row must include both a first name and a last name.',
        field: 'Name',
      });
    }

    if (normalizedName) {
      const duplicate = seenNames.get(normalizedName);
      if (duplicate) {
        issues.push({
          rowNumber: row.rowNumber,
          participantName: name,
          severity: 'error',
          message: `Duplicate participant name also appears on row ${duplicate.rowNumber}.`,
          field: 'Name',
        });
      } else {
        seenNames.set(normalizedName, row);
      }
    }

    if (row.sessions.length !== SESSION_COUNT || row.sessions.some((session) => !session)) {
      issues.push({
        rowNumber: row.rowNumber,
        participantName: name,
        severity: 'error',
        message: `Each kept row must include all ${SESSION_COUNT} session choices.`,
        field: 'Sessions',
      });
    }

    const partsByBase = new Map<string, Map<'A' | 'B', number>>();

    row.sessions.forEach((session, index) => {
      const sessionPart = getSessionPart(session);
      if (!sessionPart) return;

      const baseParts = partsByBase.get(sessionPart.base) ?? new Map<'A' | 'B', number>();
      baseParts.set(sessionPart.part, index);
      partsByBase.set(sessionPart.base, baseParts);
    });

    partsByBase.forEach((parts, base) => {
      const aIndex = parts.get('A');
      const bIndex = parts.get('B');
      const displayBase = base.replace(/\b\w/g, (letter) => letter.toUpperCase());

      if (aIndex === undefined || bIndex === undefined) {
        issues.push({
          rowNumber: row.rowNumber,
          participantName: name,
          severity: 'error',
          message: `${displayBase} has an A/B part; both A and B must be selected.`,
          field: 'Sessions',
        });
        return;
      }

      if (Math.abs(aIndex - bIndex) !== 1) {
        issues.push({
          rowNumber: row.rowNumber,
          participantName: name,
          severity: 'error',
          message: `${displayBase} A and B must be in consecutive session slots.`,
          field: 'Sessions',
        });
      }
    });
  });

  return {
    validRows,
    removedRows,
    issues,
    hasErrors: issues.some((issue) => issue.severity === 'error'),
  };
}
