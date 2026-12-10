import { visit } from 'unist-util-visit';

/**
 * Size option at the end of an image/video title: "Caption {width=50%}" or "{width=480px}".
 * Returns the caption without the option, and the width (or null).
 */
const WIDTH = /\s*\{width=(\d{1,4}(?:%|px))\}\s*$/i;
export function splitWidth(title) {
  const t = String(title ?? '');
  const m = t.match(WIDTH);
  return m ? { caption: t.replace(WIDTH, ''), width: m[1] } : { caption: t, width: null };
}

const VIDEO = /\.(mp4|webm|mov)(#loop)?$/i;

/**
 * remark: `![alt](/videos/clip.mp4 "Caption")` → <figure><video controls …></figure>.
 * Add `#loop` (`/videos/clip.mp4#loop`) for a GIF-style clip: muted, looping, autoplaying, no controls.
 * Base.astro pauses loops and shows controls for visitors who prefer reduced motion.
 * Videos live in public/videos and are referenced from the site root.
 */
export function remarkVideo({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  return (tree) => {
    visit(tree, 'image', (node, index, parent) => {
      if (!VIDEO.test(node.url) || !parent || index === undefined) return;
      const loop = node.url.toLowerCase().endsWith('#loop');
      const url = loop ? node.url.slice(0, -5) : node.url;
      const src = url.startsWith('/') ? prefix + url : url;
      const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
      const { caption: text, width } = splitWidth(node.title);
      const caption = text ? `<figcaption>${esc(text)}</figcaption>` : '';
      const style = width ? ` style="--fig-w: ${width}"` : '';
      parent.children[index] = {
        type: 'html',
        value: loop
          ? `<figure class="media"${style}><video src="${esc(src)}" data-loop autoplay muted loop playsinline preload="auto" aria-label="${esc(node.alt)}"></video>${caption}</figure>`
          : `<figure class="media"${style}><video src="${esc(src)}" controls playsinline preload="metadata" aria-label="${esc(node.alt)}"></video>${caption}</figure>`,
      };
    });
  };
}

/**
 * rehype: a paragraph containing only an image (with an optional title) → <figure> with <figcaption>.
 * Two or three images on one Markdown line (same paragraph) → one figure laid out as a row
 * (`figure.media.row`), captioned with their titles joined by " · ".
 * Images with → (or ->) between them → an evolution row; see evolutionFigure.
 * End a title with {width=50%} (or px) to cap the figure's width; see splitWidth.
 */
const ARROW = /^\s*(→|->|-&gt;|⟶)\s*$/;
const ARROW_SVG = {
  type: 'element',
  tagName: 'svg',
  properties: { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', ariaHidden: 'true' },
  children: [{ type: 'element', tagName: 'path', properties: { d: 'M5 12h14M13 6l6 6-6 6' }, children: [] }],
};

/**
 * Evolution row: 2–3 images on one line with an arrow between them
 * (`![old](./media/a.jpg "Ouroboros") → ![new](./media/b.jpg "Aegis")`, `->` works too)
 * → the images side by side, each with its own caption, and a lime arrow badge between
 * them. Stacks with a down arrow on phones. Use it to show a design changing over time.
 */
function evolutionFigure(node) {
  const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
  const imgs = kids.filter((k) => k.type === 'element' && k.tagName === 'img');
  if (imgs.length < 2 || imgs.length > 3 || kids.length !== imgs.length * 2 - 1) return null;
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i];
    const ok = i % 2 === 0 ? k.type === 'element' && k.tagName === 'img' : k.type === 'text' && ARROW.test(k.value);
    if (!ok) return null;
  }
  let width = null;
  const children = [];
  imgs.forEach((img, i) => {
    const split = splitWidth(img.properties?.title);
    if (split.width) width = split.width;
    delete img.properties.title;
    if (i > 0) {
      children.push({
        type: 'element',
        tagName: 'span',
        properties: { className: ['ev-arrow'], role: 'img', ariaLabel: 'became' },
        children: [structuredClone(ARROW_SVG)],
      });
    }
    const item = { type: 'element', tagName: 'figure', properties: { className: ['ev-item'] }, children: [img] };
    if (split.caption) {
      item.children.push({ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: split.caption }] });
    }
    children.push(item);
  });
  const className = ['media', 'evolve', `evolve-${imgs.length}`];
  return { type: 'element', tagName: 'figure', properties: width ? { className, style: `--fig-w: ${width}` } : { className }, children };
}

export function rehypeFigure() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'p' || !parent || index === undefined) return;
      const evo = evolutionFigure(node);
      if (evo) {
        parent.children[index] = evo;
        return;
      }
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (kids.length < 1 || kids.length > 3) return;
      if (!kids.every((k) => k.type === 'element' && k.tagName === 'img')) return;
      const titles = [];
      let width = null;
      for (const img of kids) {
        const split = splitWidth(img.properties?.title);
        if (split.caption) titles.push(split.caption);
        if (split.width) width = split.width;
        delete img.properties.title;
      }
      const className = kids.length > 1 ? ['media', 'row', `row-${kids.length}`] : ['media'];
      const properties = width ? { className, style: `--fig-w: ${width}` } : { className };
      const fig = { type: 'element', tagName: 'figure', properties, children: [...kids] };
      if (titles.length) {
        fig.children.push({ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: titles.join(' · ') }] });
      }
      parent.children[index] = fig;
    });
  };
}

/** rehype: drop HTML comments (<!-- notes -->) so authoring notes never reach the published page. */
export function rehypeStripComments() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return;
      const isComment = node.type === 'comment' || (node.type === 'raw' && /^\s*<!--[\s\S]*?-->\s*$/.test(node.value));
      if (isComment) {
        parent.children.splice(index, 1);
        return index;
      }
    });
  };
}
