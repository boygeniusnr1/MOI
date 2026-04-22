import { c as createComponent } from './astro-component_uudHJXOg.mjs';
import 'piccolore';
import { r as renderComponent, b as renderTemplate, m as maybeRenderHead } from './entrypoint_DT2uUKY2.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_DLAYAXuS.mjs';

const $$Signup = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Sign Up | Ministry of Inspiration", "data-astro-cid-sgjovbj7": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-sgjovbj7": true })} ${maybeRenderHead()}<main data-astro-cid-sgjovbj7> <section class="signup-container" data-astro-cid-sgjovbj7> <div class="signup-card surface-container-lowest shadow-ambient" data-astro-cid-sgjovbj7> <div class="signup-header" data-astro-cid-sgjovbj7> <span class="label-md" data-astro-cid-sgjovbj7>Join the Movement</span> <h1 class="display-md" data-astro-cid-sgjovbj7>Stay <span class="highlight" data-astro-cid-sgjovbj7>Inspired</span></h1> <p class="body-md" data-astro-cid-sgjovbj7>Get the latest news on workshops, competitions, and educational resources delivered to your inbox.</p> </div> <form class="signup-form" data-astro-cid-sgjovbj7> <div class="form-group" data-astro-cid-sgjovbj7> <label for="name" class="label-sm" data-astro-cid-sgjovbj7>Name</label> <input type="text" id="name" name="name" placeholder="Your Name" required data-astro-cid-sgjovbj7> </div> <div class="form-group" data-astro-cid-sgjovbj7> <label for="email" class="label-sm" data-astro-cid-sgjovbj7>Email</label> <input type="email" id="email" name="email" placeholder="your@email.com" required data-astro-cid-sgjovbj7> </div> <div class="form-group checkbox-group" data-astro-cid-sgjovbj7> <input type="checkbox" id="newsletter" name="newsletter" checked data-astro-cid-sgjovbj7> <label for="newsletter" class="body-sm" data-astro-cid-sgjovbj7>I want to receive the monthly newsletter</label> </div> <div class="form-group checkbox-group" data-astro-cid-sgjovbj7> <input type="checkbox" id="events" name="events" data-astro-cid-sgjovbj7> <label for="events" class="body-sm" data-astro-cid-sgjovbj7>Notify me about upcoming events in my region</label> </div> <button type="submit" class="btn-primary" data-astro-cid-sgjovbj7>Subscribe Now</button> </form> <p class="footer-text body-sm" data-astro-cid-sgjovbj7>
We respect your privacy. Unsubscribe at any time.
</p> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-sgjovbj7": true })} ` })}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/signup.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/signup.astro";
const $$url = "/signup";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Signup,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
