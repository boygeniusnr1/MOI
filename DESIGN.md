# Design System Document: Ministerial Editorial

 

## 1. Overview & Creative North Star

 

### The Creative North Star: "The Modern Architect"

This design system moves away from the generic "educational portal" aesthetic toward a high-end, editorial experience that feels both authoritative and catalytic. We are building for the **Ministry of Inspiration**, which demands a visual language of structured brilliance. 

 

The "Modern Architect" ethos is defined by **Intentional Asymmetry** and **Tonal Depth**. We reject the rigid, centered grid in favor of dynamic layouts where elements lean into whitespace. By using overlapping containers and high-contrast typography scales, we create a digital environment that feels like a premium physical publication—meticulously curated, deeply layered, and profoundly professional.

 

---

 

## 2. Colors & Surface Philosophy

 

The color palette is anchored by the deep, intellectual `primary` (#006782) and energized by vibrant `secondary` (yellow) and `tertiary` (warm amber) accents. 

 

### The "No-Line" Rule

To maintain an elevated, high-end feel, **1px solid borders are strictly prohibited for sectioning.** We do not define boundaries with lines; we define them with light. 

- Use background color shifts (e.g., a `surface-container-low` section sitting on a `background` base) to denote new content areas.

- Rely on generous whitespace to create "invisible" borders.

 

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers. Use the `surface-container` tiers to create depth:

- **Base:** `surface` (#f5fafe)

- **Secondary Tier:** `surface-container-low` (#eff4f8) for large sidebars or secondary content blocks.

- **Action Tier:** `surface-container-lowest` (#ffffff) for the most important interactive cards or "floating" workspaces.

 

### The "Glass & Gradient" Rule

Standard flat colors often feel "out-of-the-box." To add "soul":

- **Glassmorphism:** For floating navigation or modal overlays, use `surface` at 80% opacity with a `20px` backdrop-blur. 

- **Signature Gradients:** For Hero backgrounds and Primary CTAs, use a subtle linear gradient transitioning from `primary` (#006782) to `primary_container` (#00b5e2) at a 135-degree angle.

 

---

 

## 3. Typography

 

The typography strategy pairs geometric authority with humanistic legibility.

 

*   **Display & Headlines (Plus Jakarta Sans):** This modern sans-serif mirrors the geometric precision of the logo. Use `display-lg` (3.5rem) with tighter letter-spacing (-0.02em) for hero statements to create a bold, editorial impact.

*   **Body & Titles (Manrope):** We use Manrope for all functional reading. Its open counters ensure legibility even at `body-sm` (0.75rem).

*   **Scale as Authority:** Use extreme contrast. A `display-md` headline should sit confidently next to a `label-md` date—the disparity in size creates a professional, "designed" feel that middle-of-the-road sizing cannot achieve.

 

---

 

## 4. Elevation & Depth

 

We convey hierarchy through **Tonal Layering** rather than structural shadows.

 

*   **The Layering Principle:** Achieve lift by stacking. Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a natural, soft lift that mimics fine paper stocks.

*   **Ambient Shadows:** If a component must float (e.g., a dropdown), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(23, 28, 31, 0.06)`. The shadow color must be a low-opacity version of `on-surface`, never pure black.

*   **The "Ghost Border" Fallback:** If a container requires definition against a similar background, use a **Ghost Border**: `outline-variant` (#bcc8cf) at **15% opacity**.

*   **Glassmorphism Depth:** When using glass elements, use a 0.5px "inner highlight" stroke using `on-surface-variant` at 10% opacity to catch the "light" at the top edge.

 

---

 

## 5. Components

 

### Buttons

*   **Primary:** A gradient-fill (`primary` to `primary-container`) with `xl` (0.75rem) roundedness. Typography is `label-md` uppercase with 0.05em tracking.

*   **Secondary:** No fill. A Ghost Border (15% `outline-variant`) with `on-surface` text.

*   **Tertiary:** No border or fill. `primary` text color with a `sm` (0.125rem) bottom-underline that appears on hover.

 

### Input Fields

*   **Style:** Minimalist. Use `surface-container` as the background fill. 

*   **Focus State:** Instead of a heavy border, use a 2px `primary` bottom-bar and a subtle `primary_fixed` background glow.

*   **Error:** Use `error` (#ba1a1a) for the helper text and a 10% `error_container` fill for the field.

 

### Cards & Lists

*   **Constraint:** **Prohibit divider lines.** 

*   **Separation:** Separate list items using a `12px` vertical gap. For complex cards, use a `surface-container-highest` header area against a `surface-container-lowest` body.

 

### Ministry Signature Components

*   **The Inspiration Rail:** A slim, vertical navigation element using `surface-dim` with icons in `primary`.

*   **Metric Tiles:** Large `display-sm` numbers in `secondary` (yellow) paired with `label-sm` descriptors in `on-surface-variant`.

 

---

 

## 6. Do's and Don'ts

 

### Do

*   **DO** use "Negative Space" as a design element. If a layout feels crowded, increase the padding to the next step in the spacing scale.

*   **DO** align text to the left for headlines to maintain the editorial "column" feel.

*   **DO** use the `secondary_container` (yellow) sparingly as a "highlighter" for key words in a headline.

 

### Don't

*   **DON'T** use 100% black text. Always use `on-surface` (#171c1f) to maintain a premium, ink-on-paper look.

*   **DON'T** use standard "drop shadows" on every card. Rely on background color shifts first.

*   **DON'T** center-align large blocks of body text. It breaks the "Modern Architect" grid.

*   **DON'T** use 100% opaque borders. They create "visual noise" that cheapens the experience.