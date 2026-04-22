import { c as createComponent } from './astro-component_uudHJXOg.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead, c as addAttribute } from './entrypoint_DT2uUKY2.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_DLAYAXuS.mjs';
import { a as getCollection } from './_astro_content_BTsT1Gxd.mjs';

const $$Media = createComponent(async ($$result, $$props, $$slots) => {
  const articles = await getCollection("media");
  const sortedArticles = articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Media | Ministry of Inspiration", "data-astro-cid-h6iffge2": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-h6iffge2": true })} ${maybeRenderHead()}<main data-astro-cid-h6iffge2> <section class="page-hero" data-astro-cid-h6iffge2> <div class="container" data-astro-cid-h6iffge2> <span class="label-md" data-astro-cid-h6iffge2>News & Stories</span> <h1 class="display-lg" data-astro-cid-h6iffge2>MOI <span class="highlight" data-astro-cid-h6iffge2>Media</span></h1> <p class="body-lg" data-astro-cid-h6iffge2>Latest updates, festival highlights, and educational insights from the Ministry of Inspiration.</p> </div> </section> <section class="media-section surface-container-low" data-astro-cid-h6iffge2> <div class="container" data-astro-cid-h6iffge2> <div class="media-grid" data-astro-cid-h6iffge2> ${sortedArticles.map((article) => renderTemplate`<a${addAttribute(`/media/${article.id}`, "href")} class="article-card surface-container-lowest shadow-ambient" data-astro-cid-h6iffge2> <div class="article-image" data-astro-cid-h6iffge2> ${article.data.image ? renderTemplate`<img${addAttribute(article.data.image, "src")}${addAttribute(article.data.title, "alt")} data-astro-cid-h6iffge2>` : renderTemplate`<div class="image-placeholder" data-astro-cid-h6iffge2></div>`} </div> <div class="article-content" data-astro-cid-h6iffge2> <div class="article-meta" data-astro-cid-h6iffge2> <span class="label-sm" data-astro-cid-h6iffge2>${article.data.date.toLocaleDateString("en-NZ", { year: "numeric", month: "long", day: "numeric" })}</span> ${article.data.tags && renderTemplate`<span class="tag" data-astro-cid-h6iffge2>${article.data.tags[0]}</span>`} </div> <h3 class="headline-md" data-astro-cid-h6iffge2>${article.data.title}</h3> <p class="body-md" data-astro-cid-h6iffge2>${article.data.description}</p> <span class="btn-tertiary" data-astro-cid-h6iffge2>Read More</span> </div> </a>`)} </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-h6iffge2": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/media.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/media.astro";
const $$url = "/media";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Media,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
