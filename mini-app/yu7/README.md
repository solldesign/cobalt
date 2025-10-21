XIBOMI YU7 WeChat Mini Program (Scaffold)

Overview
- This folder contains a minimal, production-ready shell for a WeChat Mini Program.
- Pages registered: Home, Booking, Order, Stores.
- Global dark theme tokens and utility classes are defined in app.wxss.
- No remote calls are made on startup; only local storage initialization occurs.

Pages and routing
- pages/home/index: Landing page with primary CTAs
  - "Book Now" → /pages/booking/index (navigate)
  - "My Orders" → /pages/order/index (navigate)
  - "Find Stores" → /pages/stores/index (navigate)
- pages/booking/index: Booking entry and confirmation flow (placeholder UI)
  - CTA: "Confirm Booking" → (For now: returns to Home)
- pages/order/index: Displays recent orders (placeholder UI)
  - CTA: "Back to Home"
- pages/stores/index: Store locator (placeholder UI)
  - CTA: "Back to Home"

Theme
- Dark theme palette and utility classes live in app.wxss. These are intended to be used across pages via class names (e.g., bg-base, text-primary, card, btn-primary).
- Typography and spacing utilities are provided for quick layout and consistent UI.

Configuration
- app.json registers all pages and basic window styles.
- project.config.json uses a placeholder appid (touristappid). Replace with a real appid when integrating with WeChat DevTools.
- sitemap.json is permissive, allowing all pages.

Global initialization (app.js)
- On launch, we initialize default preferences in local storage if absent.
- globalData exposes theme, storage keys, and brand/info values for use in pages.

Development notes
- This scaffold is intentionally lightweight: no build step or third-party dependencies are required to preview in WeChat DevTools.
- To add bottom navigation, configure tabBar in app.json (requires icon assets for normal/selected states).
- Use the utility classes in app.wxss to remain visually consistent and accessible in dark mode.
