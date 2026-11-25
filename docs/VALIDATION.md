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

Calling, real WhatsApp delivery, authentication/CRM integration, server persistence, and live AI generation are not connected. The prototype labels simulated actions explicitly.

Responsive browser testing does not verify physical-phone keyboard behavior, notch/home-indicator insets, touch feel, or installed-PWA behavior. These require real-device QA before production.

Source snapshots were reconstructed from decoded Figma geometry, original imagery, and text baselines. Font rendering and some image cropping can differ from Figma; exact original content is retained in the untouched `.fig` and source inventory.
