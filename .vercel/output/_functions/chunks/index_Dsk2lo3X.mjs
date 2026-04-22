import { c as createComponent } from './astro-component_C4YbW9oT.mjs';
import 'piccolore';
import { m as maybeRenderHead, e as renderSlot, b as renderTemplate, r as renderComponent, c as addAttribute } from './entrypoint_DZH-0UwS.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_Zwd7cgG3.mjs';
import 'clsx';
import { g as getEntry } from './_astro_content_DkFarZp7.mjs';

const $$SteamsTooltip = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<span class="steams-tooltip-container" data-astro-cid-43ph2nhq> ${renderSlot($$result, $$slots["default"], renderTemplate`STEAMS`)} <span class="steams-tooltip" data-astro-cid-43ph2nhq> <strong data-astro-cid-43ph2nhq>S</strong>cience,
<strong data-astro-cid-43ph2nhq>T</strong>echnology,
<strong data-astro-cid-43ph2nhq>E</strong>ngineering,
<strong data-astro-cid-43ph2nhq>A</strong>rts,
<strong data-astro-cid-43ph2nhq>M</strong>aths,
<strong data-astro-cid-43ph2nhq>S</strong>ociety
</span> </span>`;
}, "/Users/max/Documents/Code/Websites/MOI/src/components/SteamsTooltip.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const home = await getEntry("home", "home");
  const { heroTitle, heroSubtitle, metrics = [], pillars = [] } = home?.data || {
    heroTitle: "Inspiring young minds through STEAMS learning",
    heroSubtitle: "The Ministry of Inspiration is a charitable trust that aims to inspire curiosity, creativity, and challenge through hands-on learning in Science, Technology, Engineering, Arts, Maths, and Society.",
    metrics: [],
    pillars: []
  };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Ministry of Inspiration", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-j7pv25f6": true })} ${maybeRenderHead()}<main data-astro-cid-j7pv25f6> <section class="hero" data-astro-cid-j7pv25f6> <div class="hero-content" data-astro-cid-j7pv25f6> <h1 class="display-lg" data-astro-cid-j7pv25f6>${heroTitle}</h1> <p class="body-lg" data-astro-cid-j7pv25f6> ${heroSubtitle} </p> <div class="hero-actions" data-astro-cid-j7pv25f6> <a href="/programmes" class="btn-primary" data-astro-cid-j7pv25f6>Explore Programmes</a> <a href="/about" class="btn-secondary" data-astro-cid-j7pv25f6>Learn More</a> </div> </div> <div class="hero-visual" data-astro-cid-j7pv25f6> <div class="blob blob-1" data-astro-cid-j7pv25f6></div> <div class="blob blob-2" data-astro-cid-j7pv25f6></div> <div class="card glass shadow-ambient" data-astro-cid-j7pv25f6> <span class="label-md" data-astro-cid-j7pv25f6>Upcoming Event</span> <h3 class="display-sm" data-astro-cid-j7pv25f6>Inspire Festival 2026</h3> <p class="body-sm" data-astro-cid-j7pv25f6>Join us for a celebration of curiosity and innovation.</p> <a href="/events/inspire-2026" class="btn-tertiary" data-astro-cid-j7pv25f6>Register Now</a> </div> </div> </section> <section class="pillars surface-container-low" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="pillar-grid" data-astro-cid-j7pv25f6> ${pillars.map((pillar) => renderTemplate`<div class="pillar-card surface-container-lowest shadow-ambient" data-astro-cid-j7pv25f6> <span class="pillar-number display-sm" data-astro-cid-j7pv25f6>${pillar.number}</span> <h2 class="display-sm" data-astro-cid-j7pv25f6>${pillar.title}</h2> <p class="body-md" data-astro-cid-j7pv25f6>${pillar.description}</p> <a${addAttribute(pillar.link, "href")} class="btn-tertiary" data-astro-cid-j7pv25f6>View All</a> </div>`)} </div> </div> </section> ${metrics.length > 0 && renderTemplate`<section class="metrics" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="metrics-grid" data-astro-cid-j7pv25f6> ${metrics.map((metric) => renderTemplate`<div class="metric-tile" data-astro-cid-j7pv25f6> <span class="display-sm" data-astro-cid-j7pv25f6>${metric.value}</span> <span class="label-sm" data-astro-cid-j7pv25f6>${metric.label}</span> </div>`)} </div> </div> </section>`} <section class="hubs" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="hubs-layout" data-astro-cid-j7pv25f6> <div class="hubs-content" data-astro-cid-j7pv25f6> <span class="label-md" data-astro-cid-j7pv25f6>Our Base</span> <h2 class="display-md" data-astro-cid-j7pv25f6>Based in Nelson</h2> <p class="body-lg" data-astro-cid-j7pv25f6>The Ministry of Inspiration is proudly based in Nelson, serving as a central catalyst for ${renderComponent($$result2, "SteamsTooltip", $$SteamsTooltip, { "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate`STEAMS` })} innovation across the region and beyond.</p> <div class="hub-list" data-astro-cid-j7pv25f6> <div class="hub-item" data-astro-cid-j7pv25f6> <h3 class="headline-md" data-astro-cid-j7pv25f6>Nelson Headquarters</h3> <p class="body-sm" data-astro-cid-j7pv25f6>Our main operational base where we design and deliver our flagship programmes.</p> </div> <div class="hub-item" data-astro-cid-j7pv25f6> <h3 class="headline-md" data-astro-cid-j7pv25f6>National Reach</h3> <p class="body-sm" data-astro-cid-j7pv25f6>While based in Nelson, our competitions and festivals attract students from all over New Zealand.</p> </div> </div> </div> <div class="hubs-visual surface-container-low" data-astro-cid-j7pv25f6> <!-- Placeholder for a map or illustrative graphic --> <div class="map-placeholder" data-astro-cid-j7pv25f6> <div class="dot" style="top: 60%; left: 45%;" data-astro-cid-j7pv25f6></div> </div> </div> </div> </div> </section> <section class="sponsors surface-container-lowest" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="sponsors-header" data-astro-cid-j7pv25f6> <h2 class="display-sm" data-astro-cid-j7pv25f6>Supported by Visionaries</h2> <p class="body-md" data-astro-cid-j7pv25f6>Our work is made possible through the generous support of our partners.</p> </div> <div class="sponsors-grid" data-astro-cid-j7pv25f6> <!-- Placeholders for sponsor logos --> <div class="sponsor-logo" data-astro-cid-j7pv25f6>Logo 1</div> <div class="sponsor-logo" data-astro-cid-j7pv25f6>Logo 2</div> <div class="sponsor-logo" data-astro-cid-j7pv25f6>Logo 3</div> <div class="sponsor-logo" data-astro-cid-j7pv25f6>Logo 4</div> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-j7pv25f6": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/index.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
