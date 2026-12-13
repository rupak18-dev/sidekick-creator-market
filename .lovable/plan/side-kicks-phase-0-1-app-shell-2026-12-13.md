# Side-Kicks Phase 0.1 App Shell

## Goal
Create the first polished Side-Kicks landing page and reusable app shell from Phase 0.1 of the uploaded build pack. The current `/` route is the starter placeholder, the design tokens are still the starter palette, and the root metadata is generic.

## Scope
- Replace the starter homepage with a responsive marketing page for Side-Kicks.
- Use the supplied headline: “One link for everything you create, share, and sell.” Include a concise introduction, a short feature section, primary “Get started” and secondary “Log in” actions, and a simple footer.
- Describe the intended platform benefits—bringing creator links together, showcasing offers, and supporting audience growth—without implying that later-phase features are already functional.
- Add a CSS-built, illustrative product preview that hints at a creator page and editing experience. It will be clearly presentational, with no account data or live controls.
- Add simple branded placeholder pages for `/login`, `/signup`, `/dashboard`, and `/:username`, so every requested path resolves without implementing sign-in, a dashboard, or creator-page data.
- Add a light/dark theme toggle, reusable loading and empty-state patterns, and a branded not-found presentation.
- Use accessible navigation and controls, clear focus states, and a mobile-first layout.

## Visual direction
Give Side-Kicks a polished, playful creator-studio feel: warm neutral surfaces, dark ink typography, and one confident coral accent. Use Inter, generous spacing, expressive headline scale, subtle interface detailing, and a layered CSS product preview. Start with the 390px mobile layout, then expand for desktop. Keep the colors in semantic light/dark design tokens.

## Implementation
1. Replace the placeholder in `src/routes/index.tsx` with the complete landing page and page-specific metadata.
2. Add the four requested placeholder route files and connect the landing-page actions to the sign-up and login placeholders.
3. Update `src/styles.css` with the Side-Kicks semantic color tokens, typography token, and shared UI styling; load Inter through the document head rather than a remote CSS import.
4. Update `src/routes/__root.tsx` with Side-Kicks-wide metadata, the font link, and branded not-found styling while preserving the existing root layout and outlet.
5. Add reusable loading and empty-state patterns in the existing source structure. The theme toggle should honor the visitor’s system preference initially and remember only the display choice in that browser.

## Technical details
- Keep the existing TanStack Start file-based routing and generated route tree; do not introduce a second router.
- Use only front-end code in this phase. Do not enable Lovable Cloud or add sign-in, database tables, storage, payment setup, or server functions.
- Keep the landing-page preview illustrative; no real user, sales, analytics, booking, or customer data is needed.
- Do not add a custom domain, claims about live integrations, pricing, or testimonials.

## Validation
- Check the page in the browser at 390px and 1280px widths.
- Confirm the navigation and both calls to action reach their placeholder pages, the four placeholder paths render, and unmatched paths show the branded not-found state.
- Exercise the theme toggle in both modes and check keyboard focus, readable contrast, and mobile overflow.
- Review the platform’s build check after implementation.

## Not included
Authentication, saved user content, username claiming, functional creator pages, a working dashboard, analytics, lead capture, products, bookings, payments, and integrations remain for later phases.
