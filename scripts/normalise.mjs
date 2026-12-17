/** Page markup without framework noise: React's comment markers, scripts and head. */
export function normalise(html) {
  return html
    .replace(/<!--.*?-->/gs, '')
    .replace(/<script\b.*?<\/script>/gs, '')
    .replace(/<div hidden="">\s*<\/div>/g, '')
    // Intended differences in the site around the system: "Copy import" points at this project's own path.
    // Everything marked data-plan is our own labelling of what stayed and what is left.
    .replace(/data-copy="import [^"]*"/g, 'data-copy="import"')
    .replace(/<(span|div|section)\b[^>]* data-plan="">.*?<\/\1>/gs, '');
}

/** The page without the sidebar, which is our own now: another order, names, icons and search. Run on both sides. */
export const comparableNav = html => html.replace(/<aside class="side".*?<\/aside>/s, '');

/** From the sidebar to the toast: everything a person sees. */
export function shellOf(html) {
  const start = html.indexOf('<aside');
  const toast = html.indexOf('role="status"', html.lastIndexOf('</main>'));
  return html.slice(start, html.indexOf('</div>', toast) + 6);
}
