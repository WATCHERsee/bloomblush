# Project: Bloom & Blush — Beauty Salon & Florist Studio Website

## Business Overview
Bloom & Blush is a creative studio offering beauty services (hair, makeup) alongside floral design for events. This is a business that sells a feeling and a visual identity as much as a service — clients are choosing this studio because they love the aesthetic they see online. The website's job is to feel warm, personal, and visually delightful.

Target audience: individuals booking beauty appointments, brides, event planners looking for floral design.

Core services to showcase:
- Hair styling & coloring
- Makeup artistry (everyday + bridal)
- Floral design for events/weddings
- Custom bouquet orders

## Design Theme: Aesthetic

### Color Palette
- Base: Blush pink (#F4DCD6), Sage green (#A8B79B), Cream (#FDF8F3)
- Accent: Soft lavender (#D8C6E3) or muted terracotta (#D89478)
- Rule: Soft, low-contrast palette — nothing harsh or neon.

### Typography
- Headings: Script or display accent font (e.g., Playfair Display Italic, or a soft script like "Cormorant" pairing)
- Body: Modern sans-serif (Poppins, Nunito) for readability
- Mix of the two is what gives this theme its personality

### Layout Principles
- Asymmetric grids — avoid perfectly aligned boxes
- Overlapping images and rounded/organic shapes as containers
- Soft blob shapes or watercolor-style backgrounds behind key sections
- Plenty of breathing room, but playful rather than formal spacing

### Signature Elements
- Illustration-based icons instead of generic stock icons
- Hover micro-interactions (image tilt, soft color shift, gentle scale-up)
- Instagram-style gallery grid for portfolio/before-after shots
- Rounded buttons with soft shadows, no sharp corners anywhere

### Motion & Animation
Motion should feel handmade and unhurried, like a mood board coming to life, never a corporate dashboard. Default easing: `cubic-bezier(0.22, 1, 0.36, 1)` (soft ease-out). Nothing under 250ms — this theme has no place for snappy or mechanical motion. Respect `prefers-reduced-motion: reduce` by disabling scroll-triggered movement and reducing hover transforms to opacity-only fades.

**Hover interactions**
- Service/portfolio cards: gentle scale-up (1.0 → 1.03) with a soft drop-shadow bloom, 350–450ms ease-out
- Gallery/before-after images: slight tilt (rotate 1–2deg) combined with scale, as if picked up off a table
- Buttons: soft shadow lift (translateY -2px) with a subtle background shift toward the accent tone — never a hard color swap
- Nav links & icons: underline or accent-dot draws in from center outward instead of an instant color change
- Illustration icons: a small playful wiggle or bounce (scale 1 → 1.08 → 1) on hover to feel hand-drawn rather than clicked

**Scroll interactions**
- Sections fade + rise into view (opacity 0→1, translateY 24px→0) as they enter the viewport, staggered ~80–120ms per child (card, testimonial, gallery item)
- Blob/watercolor background shapes drift slowly via parallax (~0.2–0.4x scroll speed) to add depth without distraction
- Hero imagery uses subtle parallax on scroll — foreground moves faster than the background layer
- Gallery grid images scale in slightly (0.95→1) as they cross into view, reinforcing the "discovering a mood board" feel
- Use IntersectionObserver (or Framer Motion's `whileInView` / GSAP ScrollTrigger) with `once: true` for most content; only repeat for lightweight decorative elements like floating petals or blobs
- Keep scroll-linked animation transform-only (opacity/transform) — never animate layout properties, to protect performance

### Required Pages/Sections
1. Hero (warm welcome message + soft imagery of studio/work)
2. Services (hair, makeup, florals — presented as personality-driven cards)
3. Portfolio / Gallery (real work, styled like a mood board)
4. About the Artist/Team (personal, story-driven bio)
5. Testimonials (styled like handwritten notes or soft quote cards)
6. Booking / Contact

## Development Workflow

### Design Phase — Use Stitch MCP
Use the Stitch MCP server to generate and iterate on visual design concepts before writing code. Provide Stitch with this file's theme description (colors, typography, layout principles) as context for every design generation request. Do not hand-code layout decisions — generate options via Stitch first, then select and refine.

### Build Phase — Use SpecifyPlus
Once a design direction is approved, use SpecifyPlus for the actual implementation, following a spec-driven build process:
1. Convert the approved Stitch design + this CLAUDE.md into a formal spec.
2. Break the spec into sections (hero, services, gallery, about, testimonials, booking).
3. Build section-by-section, validating each against the spec before moving to the next.
4. Keep design tokens (colors, fonts, spacing) centralized so theme consistency is enforced across all pages.
