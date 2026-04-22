import { c as createComponent } from './astro-component_C4YbW9oT.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead } from './entrypoint_DZH-0UwS.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_Zwd7cgG3.mjs';

const $$Contact = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Contact Us | Ministry of Inspiration", "data-astro-cid-uw5kdbxl": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-uw5kdbxl": true })} ${maybeRenderHead()}<main data-astro-cid-uw5kdbxl> <section class="page-hero" data-astro-cid-uw5kdbxl> <div class="container" data-astro-cid-uw5kdbxl> <span class="label-md" data-astro-cid-uw5kdbxl>Get in touch</span> <h1 class="display-lg" data-astro-cid-uw5kdbxl>Let's start a <span class="highlight" data-astro-cid-uw5kdbxl>conversation</span></h1> <p class="body-lg" data-astro-cid-uw5kdbxl>Have questions about our programmes or want to get involved? We'd love to hear from you.</p> </div> </section> <section class="contact-section surface-container-low" data-astro-cid-uw5kdbxl> <div class="container grid-2" data-astro-cid-uw5kdbxl> <div class="contact-info" data-astro-cid-uw5kdbxl> <div class="info-block" data-astro-cid-uw5kdbxl> <h3 class="display-sm" data-astro-cid-uw5kdbxl>Headquarters</h3> <p class="body-md" data-astro-cid-uw5kdbxl>Nelson, New Zealand</p> </div> <div class="info-block" data-astro-cid-uw5kdbxl> <h3 class="display-sm" data-astro-cid-uw5kdbxl>Email</h3> <a href="mailto:admin@ministryofinspiration.org" class="body-md" data-astro-cid-uw5kdbxl>admin@ministryofinspiration.org</a> </div> <div class="info-block" data-astro-cid-uw5kdbxl> <h3 class="display-sm" data-astro-cid-uw5kdbxl>Social</h3> <div class="social-links" data-astro-cid-uw5kdbxl> <a href="#" class="btn-tertiary" data-astro-cid-uw5kdbxl>Facebook</a> <a href="#" class="btn-tertiary" data-astro-cid-uw5kdbxl>Instagram</a> <a href="#" class="btn-tertiary" data-astro-cid-uw5kdbxl>LinkedIn</a> </div> </div> </div> <div class="contact-form-container surface-container-lowest shadow-ambient" data-astro-cid-uw5kdbxl> <form class="contact-form" data-astro-cid-uw5kdbxl> <div class="form-group" data-astro-cid-uw5kdbxl> <label for="name" class="label-sm" data-astro-cid-uw5kdbxl>Full Name</label> <input type="text" id="name" name="name" placeholder="John Doe" required data-astro-cid-uw5kdbxl> </div> <div class="form-group" data-astro-cid-uw5kdbxl> <label for="email" class="label-sm" data-astro-cid-uw5kdbxl>Email Address</label> <input type="email" id="email" name="email" placeholder="john@example.com" required data-astro-cid-uw5kdbxl> </div> <div class="form-group" data-astro-cid-uw5kdbxl> <label for="subject" class="label-sm" data-astro-cid-uw5kdbxl>Subject</label> <select id="subject" name="subject" data-astro-cid-uw5kdbxl> <option value="general" data-astro-cid-uw5kdbxl>General Inquiry</option> <option value="programmes" data-astro-cid-uw5kdbxl>Programmes</option> <option value="sponsorship" data-astro-cid-uw5kdbxl>Sponsorship</option> <option value="volunteer" data-astro-cid-uw5kdbxl>Volunteering</option> </select> </div> <div class="form-group" data-astro-cid-uw5kdbxl> <label for="message" class="label-sm" data-astro-cid-uw5kdbxl>Message</label> <textarea id="message" name="message" rows="5" placeholder="How can we help?" required data-astro-cid-uw5kdbxl></textarea> </div> <button type="submit" class="btn-primary" data-astro-cid-uw5kdbxl>Send Message</button> </form> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-uw5kdbxl": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/contact.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Contact,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
