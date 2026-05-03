import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  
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
