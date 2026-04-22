import { c as createComponent } from './astro-component_uudHJXOg.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead, c as addAttribute } from './entrypoint_DT2uUKY2.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_DLAYAXuS.mjs';
import { a as getCollection } from './_astro_content_BTsT1Gxd.mjs';

const $$Programmes = createComponent(async ($$result, $$props, $$slots) => {
  const programmes = await getCollection("programmes");
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Programmes | Ministry of Inspiration", "data-astro-cid-lzb2ixyh": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-lzb2ixyh": true })} ${maybeRenderHead()}<main data-astro-cid-lzb2ixyh> <section class="page-hero" data-astro-cid-lzb2ixyh> <div class="container" data-astro-cid-lzb2ixyh> <span class="label-md" data-astro-cid-lzb2ixyh>Our Offerings</span> <h1 class="display-lg" data-astro-cid-lzb2ixyh>Empowering the next generation of <span class="highlight" data-astro-cid-lzb2ixyh>innovators</span></h1> </div> </section> <section class="programmes-list" data-astro-cid-lzb2ixyh> <div class="container" data-astro-cid-lzb2ixyh> <div class="filter-bar" data-astro-cid-lzb2ixyh> <span class="label-sm" data-astro-cid-lzb2ixyh>Filter by Category:</span> <div class="filter-chips" data-astro-cid-lzb2ixyh> <span class="chip active label-sm" data-astro-cid-lzb2ixyh>All</span> <span class="chip label-sm" data-astro-cid-lzb2ixyh>Robotics</span> <span class="chip label-sm" data-astro-cid-lzb2ixyh>Education</span> <span class="chip label-sm" data-astro-cid-lzb2ixyh>Workshop</span> </div> </div> <div class="programme-grid" data-astro-cid-lzb2ixyh> ${programmes.map((prog) => renderTemplate`<div class="programme-card surface-container-lowest shadow-ambient" data-astro-cid-lzb2ixyh> <span class="category label-sm" data-astro-cid-lzb2ixyh>${prog.data.category}</span> <h2 class="display-sm" data-astro-cid-lzb2ixyh>${prog.data.title || prog.id}</h2> <p class="body-md" data-astro-cid-lzb2ixyh>${prog.data.description}</p> <a${addAttribute(prog.data.link, "href")} class="btn-tertiary" data-astro-cid-lzb2ixyh>Learn More</a> </div>`)} </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-lzb2ixyh": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/programmes.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/programmes.astro";
const $$url = "/programmes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Programmes,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
