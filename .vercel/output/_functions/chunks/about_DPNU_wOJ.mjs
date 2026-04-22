import { c as createComponent } from './astro-component_uudHJXOg.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead, F as Fragment } from './entrypoint_DT2uUKY2.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_DLAYAXuS.mjs';
import { g as getEntry } from './_astro_content_BTsT1Gxd.mjs';
import { r as renderEntry } from './runtime_BMP6wRZq.mjs';

const $$About = createComponent(async ($$result, $$props, $$slots) => {
  const about = await getEntry("about", "about");
  const { title, subtitle, mission } = about?.data || {
    title: "Building a culture of curiosity and innovation",
    subtitle: "Who we are"
  };
  const { Content } = about ? await renderEntry(about) : { Content: null };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "About Us | Ministry of Inspiration", "data-astro-cid-kh7btl4r": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-kh7btl4r": true })} ${maybeRenderHead()}<main data-astro-cid-kh7btl4r> <section class="page-hero" data-astro-cid-kh7btl4r> <div class="container" data-astro-cid-kh7btl4r> ${subtitle && renderTemplate`<span class="label-md" data-astro-cid-kh7btl4r>${subtitle}</span>`} <h1 class="display-lg" data-astro-cid-kh7btl4r>${title}</h1> </div> </section> <section class="content-section" data-astro-cid-kh7btl4r> <div class="container grid-2" data-astro-cid-kh7btl4r> <div class="text-content" data-astro-cid-kh7btl4r> ${mission && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-kh7btl4r": true }, { "default": async ($$result3) => renderTemplate` <h2 class="display-sm" data-astro-cid-kh7btl4r>${mission.title}</h2> <p class="body-lg" data-astro-cid-kh7btl4r>${mission.text}</p> ` })}`} <div class="story-content content body-md" data-astro-cid-kh7btl4r> ${Content ? renderTemplate`${renderComponent($$result2, "Content", Content, { "data-astro-cid-kh7btl4r": true })}` : renderTemplate`<p data-astro-cid-kh7btl4r>The Ministry of Inspiration is a Nelson-based charitable trust dedicated to inspiring young minds through STEAMS learning.</p>`} </div> </div> <div class="visual-content surface-container-low shadow-ambient" data-astro-cid-kh7btl4r> <!-- Visual placeholder --> </div> </div> </section> <section class="team surface-container-low" data-astro-cid-kh7btl4r> <div class="container" data-astro-cid-kh7btl4r> <h2 class="display-md" data-astro-cid-kh7btl4r>The Visionaries</h2> <div class="team-grid" data-astro-cid-kh7btl4r> <div class="team-card surface-container-lowest shadow-ambient" data-astro-cid-kh7btl4r> <div class="avatar-placeholder" data-astro-cid-kh7btl4r></div> <h3 class="headline-md" data-astro-cid-kh7btl4r>The Team</h3> <p class="body-sm" data-astro-cid-kh7btl4r>Dedicated educators, engineers, and artists working together to inspire the next generation in Nelson.</p> </div> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-kh7btl4r": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/about.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
