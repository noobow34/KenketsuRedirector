import { userPage } from '../../_template.js';

export function onRequest({ params }) {
  const html = userPage(params.userId);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
