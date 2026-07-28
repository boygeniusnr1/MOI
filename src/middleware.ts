import { defineMiddleware } from 'astro:middleware';

function timingSafeEqual(left: string, right: string): boolean {
  if (left.length !== right.length) return false;

  let result = 0;
  for (let index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }

  return result === 0;
}

function isAuthorizedAdmin(request: Request): boolean {
  const password = import.meta.env.ADMIN_PASSWORD;

  if (!password && import.meta.env.DEV) return true;
  if (!password) return false;

  const authorization = request.headers.get('authorization');
  if (!authorization?.startsWith('Basic ')) return false;

  const credentials = atob(authorization.slice('Basic '.length));
  const separatorIndex = credentials.indexOf(':');
  const suppliedPassword = separatorIndex === -1 ? '' : credentials.slice(separatorIndex + 1);

  return timingSafeEqual(suppliedPassword, password);
}

function adminAuthResponse(): Response {
  return new Response('Admin password required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="MOI Admin", charset="UTF-8"',
    },
  });
}

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);

  if (url.pathname.startsWith('/admin') && !isAuthorizedAdmin(context.request)) {
    return adminAuthResponse();
  }

  // Intercept any Keystatic authentication routes
  if (url.pathname.includes('/api/keystatic/github')) {
    const forwardedHost = context.request.headers.get('x-forwarded-host');
    const forwardedProto = context.request.headers.get('x-forwarded-proto');

    if (forwardedHost && forwardedProto) {
      const correctUrl = new URL(context.request.url);
      correctUrl.host = forwardedHost;
      correctUrl.protocol = forwardedProto;

      // Log for Vercel debugging
      console.log(`[Middleware] Rewriting Keystatic URL to: ${correctUrl.toString()}`);

      const newRequest = new Request(correctUrl.toString(), context.request);
      
      Object.defineProperty(context, 'url', { value: correctUrl, writable: false });
      Object.defineProperty(context, 'request', { value: newRequest, writable: false });
    }
  }

  return next();
});
