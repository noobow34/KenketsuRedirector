import { sharePage } from '../_template.js';

export function onRequest({ params }) {
  const html = sharePage(params.shareId);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
