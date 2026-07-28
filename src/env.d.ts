/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  XLSX?: {
    read(data: ArrayBuffer, options: { type: 'array' }): {
      SheetNames: string[];
      Sheets: Record<string, unknown>;
    };
    utils: {
      sheet_to_json(sheet: unknown, options: { header: 1; blankrows: false }): unknown[][];
    };
  };
}
