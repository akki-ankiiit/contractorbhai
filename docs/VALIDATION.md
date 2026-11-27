# Validation

Validated on 26 November 2026 (Asia/Kolkata).

## Automated

`npm run build` passes TypeScript strict compilation and the Vite production build. `npm test` passes all six checks:

1. Filtered bulk selection preserves records outside the filter and reverses correctly.
2. Calendar boundaries use real month lengths, including leap years.
3. Demo delivery rejects missing text/recipients and is always explicitly simulated.
4. All 12 frames and all 853 uniquely identified original text layers are retained.
5. Conflicting original totals, counts, dates, and confirmation claims remain unchanged.
6. All 97 runtime image references and all 12 source snapshots exist locally.

The SHA-256 of the original `CB.fig` still matches `source-manifest.json` after implementation. The original reference archive includes a byte-identical copy of that file.

## Browser

All 12 canonical frame routes were opened and their expected state/heading was verified after a fresh reload. No new browser console errors occurred during that pass.

Thirty-two responsive checks covered eight representative routes at **320, 390, 768, and 1440 px** widths: overview, profile overview, personal details, gifts, reminders, festival composer, recipient selection, and source review. There were no broken images or page-level horizontal overflow in the final pass. Scrollable template, tab, and image rows remain intentionally scrollable within their containers.

Interaction checks covered:

- Contractor search and clearing the query
- Toggling favorites and the saved count
- All six detailed profile sections and key original values
- Birthday draft editing, review, and simulated confirmation
- Festival compose, filtering, selecting recipients, per-recipient message overrides, review, and simulated confirmation
- Anniversary-specific message content and returning from review to compose
- Accessible names for all four icon-only mobile reminder actions
- Design review showing 12 mapped source frames

## Verification limits

The reference-theme edition was checked across **15 routes at 320, 360, 390, and 430 px** (60 combinations). All six detailed profile sections, both reminder contexts, composer, recipients, account, assistant, source review, and contractor directory were included. No broken images or page-level horizontal overflow were found. Anthropic Serif and Inter are served from bundled local font files.

The local mobile edition adds a dedicated `/mobile.html` preview. A final pass covered seven representative routes at **320, 390, and 430 px** (21 route/viewport checks), with no page-level horizontal overflow or broken images. Contextual back navigation, selected bottom navigation, the mobile menu, preview width controls, and screen picker were checked. The source archive is independently extracted and built before delivery; see `MOBILE-LOCAL.md` for startup instructions.

Calling, real WhatsApp delivery, authentication/CRM integration, server persistence, and live AI generation are not connected. The prototype labels simulated actions explicitly.

Responsive browser testing does not verify physical-phone keyboard behavior, notch/home-indicator insets, touch feel, or installed-PWA behavior. These require real-device QA before production.

Source snapshots were reconstructed from decoded Figma geometry, original imagery, and text baselines. Font rendering and some image cropping can differ from Figma; exact original content is retained in the untouched `.fig` and source inventory.

## Typography, search, and profile navigation refinement

The production build and all six existing tests passed after the refinement. A browser pass covered 15 routes at 320, 390, and 430 px (45 combinations) with no page-level horizontal overflow or broken loaded images. Page headings use 27–28 px and profile names 25–26 px on mobile. Desktop profile navigation was checked at 1280 px: all six 44 px tabs remain visible.

Search filtering, the singular/plural result count, the 54 px search surface, the 44 px clear target, and returning keyboard focus to the input were verified. Profile tabs were checked with Home, End, ArrowLeft, and ArrowRight, including wrapping, one keyboard tab stop, linked panel labels, and visibility of the active segment. Native pointer selection in a scrolled profile preserved its 736 px document position and retained focus on the selected tab. CSS removes inherited smooth scrolling and excludes changing profile content from browser scroll anchoring.

The prior archive was compared byte-for-byte: data.ts, domain.ts, source-frames.json, and source-manifest.json are unchanged. All original frame text and source assets remain included. Physical-phone touch and keyboard behavior still require hardware QA.

## Curved search and card contrast

The updated search capsule uses a 56 px height, fully rounded ends, and the bundled Anthropic Serif Text at 16 px. Contractor and recipient search were checked at 360, 390, and 430 px with no horizontal overflow. Contractor filtering, the 44 px clear target, result count, and restoring input focus were verified. The canvas computes to #F2F1ED and cards to #FFFFFF, with soft blurred shadows. The production build passed.

## Corrected card links and white navigation

The production build and all six existing tests passed. The Home card action and all five directory-card actions opened the complete Mukesh profile demo directly, with no summary placeholder. The six original profile tabs were restored, starting with Overview. The Personal tab still opens its original details. Computed bottom-navigation color is the restored translucent white rgba(247,247,244,0.85). All original source records and frame inventories remain unchanged.

## Profile details and liquid-glass-style dock

The final production build passes. All six existing tests pass, including preservation of 12 frames, 853 original text layers, and all source imagery. Media & hobbies and Premiumness & work quality were browser-checked at 320, 390, and 430 px (six section/width checks): no page-level horizontal overflow or broken images were found. All seven media images and four quality images remain present. The six work-quality/education notes retain their exact source text. Numeric fractions accompany visual rating steps.

Home, Contractors, Reminders, and Favorites were each clicked and their selected states verified. More opens the existing workspace dialog. Navigation targets measured at least 56 × 56 px; the separate More control measured 62–68 px. Final 9 px labels fit their 56 px targets at 320 px. The photo viewer opens original images and returns keyboard focus to the originating image button after Escape. The workspace dialog also restores focus to More after Escape. Profile tabs use the supplied Anthropic Serif Text and fully rounded capsules.

Reduced-motion, increased-contrast, and reduced-transparency fallbacks are included in CSS. Physical-phone glass rendering, safe areas, and touch feel remain device QA items.
