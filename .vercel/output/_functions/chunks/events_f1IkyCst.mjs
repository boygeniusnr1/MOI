import { c as createComponent } from './astro-component_uudHJXOg.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead, c as addAttribute } from './entrypoint_DT2uUKY2.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_DLAYAXuS.mjs';
import { a as getCollection } from './_astro_content_BTsT1Gxd.mjs';

const $$Events = createComponent(async ($$result, $$props, $$slots) => {
  const events = await getCollection("events");
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Events | Ministry of Inspiration", "data-astro-cid-ro7pgs3h": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-ro7pgs3h": true })} ${maybeRenderHead()}<main data-astro-cid-ro7pgs3h> <section class="page-hero" data-astro-cid-ro7pgs3h> <div class="container" data-astro-cid-ro7pgs3h> <span class="label-md" data-astro-cid-ro7pgs3h>What's On</span> <h1 class="display-lg" data-astro-cid-ro7pgs3h>Upcoming <span class="highlight" data-astro-cid-ro7pgs3h>Events</span> & Festivals</h1> <p class="body-lg" data-astro-cid-ro7pgs3h>Join us for hands-on workshops, competitive challenges, and community festivals in Nelson and across New Zealand.</p> </div> </section> <section class="events-section surface-container-low" data-astro-cid-ro7pgs3h> <div class="container" data-astro-cid-ro7pgs3h> <div class="events-grid" data-astro-cid-ro7pgs3h> ${events.map((event) => renderTemplate`<div class="event-card surface-container-lowest shadow-ambient" data-astro-cid-ro7pgs3h> <div class="event-image" data-astro-cid-ro7pgs3h></div> <div class="event-content" data-astro-cid-ro7pgs3h> <span class="event-date label-sm" data-astro-cid-ro7pgs3h>${event.data.date}</span> <h3 class="display-sm" data-astro-cid-ro7pgs3h>${event.data.title || event.id}</h3> <p class="body-md" data-astro-cid-ro7pgs3h>${event.data.description}</p> <div class="event-footer" data-astro-cid-ro7pgs3h> <span class="event-location label-sm" data-astro-cid-ro7pgs3h>${event.data.location}</span> <a${addAttribute(event.data.link, "href")} class="btn-tertiary" data-astro-cid-ro7pgs3h>Learn More</a> </div> </div> </div>`)} </div> </div> </section> <section class="newsletter-cta" data-astro-cid-ro7pgs3h> <div class="container" data-astro-cid-ro7pgs3h> <div class="cta-card shadow-ambient" data-astro-cid-ro7pgs3h> <h2 class="display-md" data-astro-cid-ro7pgs3h>Don't miss a beat</h2> <p class="body-lg" data-astro-cid-ro7pgs3h>Subscribe to our newsletter to get notified about new events and early bird registrations.</p> <a href="/signup" class="btn-secondary" data-astro-cid-ro7pgs3h>Join Mailing List</a> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-ro7pgs3h": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/events.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/events.astro";
const $$url = "/events";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Events,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
