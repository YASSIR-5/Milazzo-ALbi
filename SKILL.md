---
name: immersive-web-design
description: Design, implement, and visually validate cinematic editorial websites, interactive product showcases, portfolios, and scroll-driven experiences. Use when the user wants Apple-inspired or Awwwards-quality storytelling, full-bleed art direction, meaningful animation, 3D product interactions, or an alternative to generic block-based websites. Works on new and existing sites without imposing a fixed brand or technology stack.
---

# Immersive web design

## Goal

Build websites that feel like intentional, continuous experiences rather than assembled templates. Combine a clear story, distinctive art direction, authentic imagery, deliberate motion and reliable implementation. The user should be able to judge the result visually, without needing to edit code. This skill is reusable across brands and projects; do not copy any particular portfolio's colors, content or layout unless requested.

## 1. Establish the brief and boundaries

Read current user instructions, reference images/videos, codebase conventions, relevant existing design system and assets. Determine the audience, action the user wants visitors to take, content priority, constraints, devices, brand personality, accessibility and performance targets. Identify approved elements and preserve them. If enough context already exists, proceed without repeating questions. If a decision materially changes the design and cannot be inferred, ask a focused question or present explicit alternatives; for nonessential details, choose a reasonable default and disclose it.

For an existing site, take a baseline screenshot and inspect actual rendered behavior before editing. Check repository status and deployment workflow. Do not redesign functioning approved sections to fix an isolated motion issue. Never overwrite another agent's uncommitted changes or assume write access. Develop on a feature branch when available.

## 2. Art direction before components

Define a visual thesis in one sentence, e.g. “a tactile engineering exhibit that reveals the mechanism as you scroll,” not “a modern responsive website.” Choose a coherent palette, typography, image language, light/shadow treatment, spatial rhythm and signature motion. Use references for principles, not literal imitation or branding appropriation.

Create a scene storyboard with each scene's purpose, dominant visual, text, composition, entry and exit, primary interaction and responsive alternative. Compose the page as a sequence of visual states with deliberate transitions. Make every major scene earn its place. The number of scenes comes from the narrative, not a template.

### Visual principles

- One strong focal point per composition; use dramatic scale contrast, hierarchy, alignment, asymmetry and negative space.
- Full-bleed imagery or deliberately cropped photographic environments when appropriate. Keep the subject readable. Blend foreground, background and text through lighting and composition instead of boxed containers.
- Establish a typographic system with expressive display type, readable body type and an optional editorial accent. Use fluid sizing and appropriate measure; maintain readability at every breakpoint.
- Use repeated motifs (e.g. curve, line, texture, color transition) to connect scenes. Motion should reveal a relationship, change viewpoint, explain a mechanism or reinforce navigation.
- Use authentic photography, product renders, diagrams and screenshots when evidence matters. Generated decorative backgrounds may be suitable if requested, but never invent actual products, outcomes or people’s experiences.
- Avoid default component-library aesthetics: identical rounded rectangles, excessive pill badges, 3-column card grids for unrelated content, gratuitous gradients and glassmorphism, generic icons, meaningless stats, multiple CTAs and repeated identical scroll fades. Cards and grids remain legitimate when they are the best way to organize genuinely comparable items. Avoid replacing a cliché with gratuitous complexity.
- Keep navigation concise and recognizable. A site may be immersive without hiding navigation or making content hard to find.

## 3. Prepare the content and assets

Inventory source files, actual imagery, video, diagrams, models, dimensions, metadata, licensing and provenance. Distinguish originals, optimized derivatives, placeholders and missing assets. Establish a stable asset naming scheme and public paths. Produce responsive variants (e.g. AVIF/WebP), intentional art-directed crops, optimized video and posters. Preserve originals outside deployment if private or heavy. Preload critical visuals; lazy-load the rest.

For engineering/product work, factual claims come from actual documentation, source, measurement or user confirmation. Separate implemented vs planned, simulated vs deployed, prototype vs production, historical model vs as-built. Explain unsupported selection motives as technical roles rather than pretending to know the creator's personal reasons. Never publish private data, secrets or unapproved third-party media.

For 3D: inspect actual GLB/glTF hierarchy, mesh names, units, transforms, pivots, bounds, materials, texture orientation and revision. Use independent named meshes and exact baseline transforms. Record assembly/explosion poses and collision/clearance caveats. Use exported source CAD rather than generating lookalike geometry. Do not combine incompatible revisions as a verified assembly.

## 4. Choose the simplest reliable implementation

Reuse the existing framework and build tools unless a real requirement justifies changing them. Typical stack: semantic HTML/CSS and React/Next.js if already used; GSAP and ScrollTrigger for advanced synchronized timelines; CSS sticky/native scroll for straightforward pinning; Three.js/React Three Fiber for true 3D; native View Transitions or GSAP Flip for shared DOM elements. No dependency is mandatory. Favor progressive enhancement and a static meaningful fallback. Use CSS transitions for simple local interactions. Avoid multiple animation libraries controlling the same properties.

Model state explicitly: selection state, scroll progress, loading, motion preference, viewport and route restoration. Keep layout and animation state separate; React should not overwrite intermediate animated dimensions. Register animation plugins, scope selectors to components, cleanup timelines/listeners, and refresh after real layout changes. Avoid initializing hidden WebGL scenes or repeatedly loading assets because a render created new object references. Use stable callbacks and data.

## 5. Motion recipes

These are patterns, not mandatory effects. Pick only those justified by the narrative.

### Cinematic opening

Establish background, reveal main subject with a mask or natural occlusion, stagger title lines, then supporting text and navigation. ~1–2s is a reasonable starting point for a rich entrance; do not block access while animating. Avoid an unnecessary replay on every navigation. Provide immediate static state for reduced motion and failure. Do not leave an invisible page when a script or asset fails.

### Curved curtain + pinned parallax

Create a shared viewport or carefully layered transition between outgoing and incoming scenes. Use an animated SVG path/clip-path or equivalent for the boundary; derive any luminous edge from the same path and coordinate space. Move the curve through the viewport while incoming scene is revealed under it and outgoing scene remains pinned or sticky. Parallax subject/background/text at different deliberate speeds. Animate normalized scroll progress with a scrubbed timeline. Both incoming content and backdrop must obey the actual boundary if they cross it; don't just draw a curve on a rectangular wipe. Keep recognizable shape through the key reveal. Check beginning, intermediate states, end and reverse. Avoid hard scroll lock, scroll hijack, overscroll gaps and decorative edge detached from the mask.

### Expanding image accordion

Animate actual width/flex-grow or numeric layout value, not just text opacity. Synchronously expand selected panel and contract all others. Maintain a constant total track width, stable gaps and continuous image crop/crossfade. A starting duration of 0.6–0.9s and ease such as `power3.inOut` can be tuned. Mask outgoing compact label and incoming headline; stagger supporting copy subtly. Decode both images before swapping. Use stable hit testing; moving boundaries must not repeatedly restart the timeline. Rapid changes continue from current interpolated values, without jumps. Keyboard focus and touch selection remain usable. Sample actual bounds during motion to prove interpolation.

### Scroll-driven exploded assembly

Use a pinned/sticky scene and a normalized scrubbed timeline with phases: assembled → progressive separation → component inspection → reassembly. Derive positions from exact original transforms plus verified offsets. Drive parts, camera, label visibility and highlight from the same progress. Keep camera stable enough to understand mechanics, use deliberate focus rather than endless auto-rotation. Project annotation anchors from 3D to screen, keep text readable and avoid obscuring subject. Provide text for all parts as an accessible static alternative. No visible progress slider unless explicitly required. Use identical deterministic start/end transforms and reverse smoothly. Do not pass historical CAD off as the final physical product.

### Photo helix with macOS-like scale transition

Place real images along a helix in 3D (CSS perspective or WebGL). Animate gallery rotation and depth with normal vertical scroll, not mandatory buttons or auto spin. On click, capture the selected image's projected position, size, rotation and perspective; animate it from that exact position into the centered full-size viewer while its rotation neutralizes and backdrop darkens. Reverse to the original position on close. GSAP Flip works for DOM elements; for WebGL, use screen-projected geometry plus synchronized overlay or a coordinated mesh animation. Hide duplicate only once the overlay takes over. Freeze gallery position while open; restore scroll and keyboard focus; Escape, explicit close and outside click. Use accessible image buttons even if meshes are the visual layer. Do not settle for a modal that merely fades in. Start around 550–750ms open, 450–650ms close; tune by eye. Reduced motion may open directly without travel.

### Shared-element navigation

Use native View Transitions or a measured FLIP when a thumbnail becomes a detail hero. Preserve selected item, URL, language and scroll state. Return via browser back when appropriate; support direct deep links and reload. Avoid showing two versions of an element or incorrectly animating all thumbnails with the same transition name. Fall back gracefully when unsupported. Do not compromise normal navigation for the animation.

### Draggable horizontal showcase

Two or more full-size meaningful items with intentional preview crops and smooth translation. Support drag, swipe, keyboard arrows and minimal accessible controls. Separate click from drag via movement threshold; do not accidentally follow links on swipe. Allow normal vertical scroll, no forced gesture hijack or autoplay by default. Update title and active state in sync. Use native scroll snap or GSAP if reliable. Prefer calm momentum and settling rather than elaborate effects.

## 6. Responsive and inclusive behavior

Design mobile compositions, not merely scaled desktop. Decide which element moves where, how much text fits, and how touch replaces hover. Keep primary interactive concept where performant; reduce complexity before removing it. Test desktop, narrow laptop, tablet and phone, coarse/fine pointer and keyboard. Ensure focus styles, labels, alt text, text contrast and 44px touch targets. Modal focus trap and return; do not make canvas the only accessible path. Honor `prefers-reduced-motion` with static alternatives and nonanimated navigation. A user's intentional reduced-motion setting is not a bug. Avoid keyboard traps and audio autoplay. Keep full content available without animation.

Performance: measure real asset weight and loading. Optimize hero and critical fonts, use responsive images; lazy-load noncritical 3D, videos and expensive code; render only on demand or while visible, limit DPR, dispose textures/geometries/materials, handle WebGL loss and errors with meaningful fallback. Reserve media dimensions to prevent layout shift. Avoid rendering expensive blur filters across moving fullscreen layers. Prefer transform/opacity for composition, but measure actual layout where needed. Test a throttled connection and ordinary hardware. Keep document scrolling natural.

## 7. Build and verify in the browser

Do not treat source code, a static screenshot or a successful build as proof of working animation.

1. Run existing typecheck, lint/tests and production build. Use actual production preview, not only development mode.
2. Compare screenshots to approved art direction. Check typography, crop, spacing, hierarchy, contrast, overflow and transition seams. Take intermediate screenshots, not just end states.
3. Test motion at start/25%/50%/75%/end, reverse scrolling, fast scrolling, repeated hover/click, interruption, resize, refresh midway and navigation away/back. Record screen video. Check reduced-motion mode and disabled WebGL/slow asset behavior.
4. Verify desktop and mobile separately. Example sizes: 1440×900, 1280×720, 390×844, plus viewport-specific issues. Check real touch and keyboard. Verify every link and direct route, language persistence, previous scroll restoration, no console errors and no unrelated regressions.
5. For accordion, use Playwright or equivalent to sample `getBoundingClientRect()` width every 50ms during a hover; log active item and computed CSS. For pinned timeline, verify scroll trigger start/end and mask path coordinates at progress checkpoints. For 3D, verify actual positions at assembled, exploded and reassembled, not just visible movement. For shared photo overlay, compare start/end projected bounds, rotation and scroll.
6. If something fails, isolate its runtime cause before rewriting: same deployment/version? cached assets? reduced motion? pointer media query? competing CSS/GSAP/React state? timeline killed repeatedly? incorrect pin/clip coordinate space? missing media decode? network failure? hardware acceleration? Use browser performance/console/network tools to verify rather than speculate.
7. Deliver the working change, changed files, actual test results, visual evidence, assumptions, remaining blockers and rollback/preview link. Be explicit if runtime access is unavailable; do not claim unperformed tests. Ask for approval before production merge if the workflow requires it.

## 8. Completion rubric

The page has a clear narrative, authentic content and a recognizable aesthetic. The visitor can navigate and understand it without instructions. Motion is smooth, reversible when appropriate, meaningful and works on tested devices. The mobile experience is deliberate. Accessibility and performance are respected. Approved existing work remains intact. No fabricated evidence or claims. A page is not complete if it only compiles or its end states look right while the motion jumps.
