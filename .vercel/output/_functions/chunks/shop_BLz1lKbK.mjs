import { c as createComponent } from './astro-component_C4YbW9oT.mjs';
import 'piccolore';
import { d as createRenderInstruction, r as renderComponent, b as renderTemplate, m as maybeRenderHead, c as addAttribute } from './entrypoint_DZH-0UwS.mjs';
import { $ as $$Layout, a as $$Header, b as $$Footer } from './Footer_Zwd7cgG3.mjs';
import { a as getCollection } from './_astro_content_DkFarZp7.mjs';

async function renderScript(result, id) {
  const inlined = result.inlinedScripts.get(id);
  let content = "";
  if (inlined != null) {
    if (inlined) {
      content = `<script type="module">${inlined}</script>`;
    }
  } else {
    const resolved = await result.resolve(id);
    content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"></script>`;
  }
  return createRenderInstruction({ type: "script", id, content });
}

const $$Shop = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Shop;
  const products = await getCollection("products");
  const success = Astro2.url.searchParams.get("success");
  const canceled = Astro2.url.searchParams.get("canceled");
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Shop | Ministry of Inspiration", "data-astro-cid-5w43p2qc": true }, { "default": async ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-5w43p2qc": true })} ${maybeRenderHead()}<main data-astro-cid-5w43p2qc> <section class="page-hero" data-astro-cid-5w43p2qc> <div class="container" data-astro-cid-5w43p2qc> ${success && renderTemplate`<div class="alert success shadow-ambient" data-astro-cid-5w43p2qc> <p class="body-md" data-astro-cid-5w43p2qc><strong data-astro-cid-5w43p2qc>Success!</strong> Your order has been placed. Check your email for confirmation.</p> </div>`} ${canceled && renderTemplate`<div class="alert error shadow-ambient" data-astro-cid-5w43p2qc> <p class="body-md" data-astro-cid-5w43p2qc><strong data-astro-cid-5w43p2qc>Canceled.</strong> Your payment was not processed. Please try again if you wish to complete your purchase.</p> </div>`} <span class="label-md" data-astro-cid-5w43p2qc>Learning Resources</span> <h1 class="display-lg" data-astro-cid-5w43p2qc>STEAMS <span class="highlight" data-astro-cid-5w43p2qc>Shop</span></h1> <p class="body-lg" data-astro-cid-5w43p2qc>Equip your classroom or home with our curated STEAMS kits and educational resources.</p> </div> </section> <section class="shop-section surface-container-low" data-astro-cid-5w43p2qc> <div class="container shop-layout" data-astro-cid-5w43p2qc> <div class="shop-grid" data-astro-cid-5w43p2qc> ${products.map(({ data }) => renderTemplate`<div class="product-card surface-container-lowest shadow-ambient" data-astro-cid-5w43p2qc> <div class="product-image" data-astro-cid-5w43p2qc></div> <div class="product-content" data-astro-cid-5w43p2qc> <h3 class="headline-md" data-astro-cid-5w43p2qc>${data.name}</h3> <p class="body-md" data-astro-cid-5w43p2qc>${data.description}</p> <div class="product-footer" data-astro-cid-5w43p2qc> <span class="display-sm price" data-astro-cid-5w43p2qc>$${data.price.toFixed(2)}</span> <div class="add-to-cart-controls" data-astro-cid-5w43p2qc> <input type="number" value="1" min="1" class="quantity-input"${addAttribute(data.id, "data-id")} data-astro-cid-5w43p2qc> <button class="btn-primary add-to-cart-btn"${addAttribute(data.id, "data-id")}${addAttribute(data.name, "data-name")}${addAttribute(data.price, "data-price")} data-astro-cid-5w43p2qc>
Add to Cart
</button> </div> </div> </div> </div>`)} </div> <aside class="cart-sidebar surface-container-lowest shadow-ambient" id="cart-sidebar" data-astro-cid-5w43p2qc> <h3 class="headline-sm" data-astro-cid-5w43p2qc>Your Cart</h3> <div id="cart-items" class="cart-items-list" data-astro-cid-5w43p2qc> <p class="body-md empty-msg" data-astro-cid-5w43p2qc>Your cart is empty</p> </div> <div class="cart-footer" data-astro-cid-5w43p2qc> <div class="cart-total" data-astro-cid-5w43p2qc> <span class="label-md" data-astro-cid-5w43p2qc>Total</span> <span class="headline-sm" id="cart-total-price" data-astro-cid-5w43p2qc>$0.00</span> </div> <button id="checkout-btn" class="btn-primary full-width" disabled data-astro-cid-5w43p2qc>Checkout</button> </div> </aside> </div> </section> <section class="features-section" data-astro-cid-5w43p2qc> <div class="container" data-astro-cid-5w43p2qc> <div class="features-grid" data-astro-cid-5w43p2qc> <div class="feature-item" data-astro-cid-5w43p2qc> <h4 class="label-md" data-astro-cid-5w43p2qc>Educational Discounts</h4> <p class="body-sm" data-astro-cid-5w43p2qc>We offer bulk pricing for schools and community groups. Contact us for a quote.</p> </div> <div class="feature-item" data-astro-cid-5w43p2qc> <h4 class="label-md" data-astro-cid-5w43p2qc>NZ Wide Shipping</h4> <p class="body-sm" data-astro-cid-5w43p2qc>Fast and reliable shipping to all corners of Aotearoa.</p> </div> <div class="feature-item" data-astro-cid-5w43p2qc> <h4 class="label-md" data-astro-cid-5w43p2qc>Support Our Mission</h4> <p class="body-sm" data-astro-cid-5w43p2qc>100% of proceeds go back into funding our educational programmes.</p> </div> </div> </div> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-5w43p2qc": true })} ` })} ${renderScript($$result, "/Users/max/Documents/Code/Websites/MOI/src/pages/shop.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/max/Documents/Code/Websites/MOI/src/pages/shop.astro", void 0);

const $$file = "/Users/max/Documents/Code/Websites/MOI/src/pages/shop.astro";
const $$url = "/shop";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Shop,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
