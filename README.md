# ContractorBhai redesign

A responsive, clickable React + TypeScript prototype of the supplied ContractorBhai app. All 12 source frames are mapped in **Design review** inside the prototype. The original `CB.fig` has not been edited.

## Current visual theme

The latest local edition follows the supplied mobile-app reference: **Anthropic Serif** display text paired with **Inter**, warm white surfaces, peach/cream/ice-blue gradients, black pill-shaped actions, delicate Lucide icons, and softly blurred white and gray shadows. `src/reference-theme.css` defines the theme and is imported after the shared and mobile layout styles. Anthropic Serif uses the exact font files supplied by the user, with Display for larger headings and Text for smaller editorial text; Inter remains the companion for body copy and controls.

All fonts and assets are bundled locally. The reference-theme source archive needs no ChatGPT sign-in or API key. The existing private hosted Site retains its previously published appearance; use the local preview for this edition.

The latest revision adds fully curved Anthropic Serif profile tabs, redesigned media and work-quality cards with numeric ratings and expandable original photos, and a floating liquid-glass-style bottom dock inspired by the supplied navigation reference. The dock groups four destinations with a separate More control and a neutral frosted highlight for the selected tab. Source records are unchanged.

## Run

Requires Node.js 20.19+ or 22+.

```sh
npm ci
npm run dev
```

Vite prints the local URL. Hash routes allow the built app to work on static hosting without server routing rules.

### Mobile version

```sh
npm install
npm run dev:mobile
```

This opens **http://localhost:5173/mobile.html**: a working phone preview with 360, 390, and 430 px sizes and a screen picker. Use the URL printed by Vite if port 5173 is busy. No ChatGPT sign-in or API key is required. The app automatically fills the screen when opened on a phone; `/index.html` opens the responsive app directly.

The main React file is **`src/App.tsx`**. It uses React + TypeScript, Vite, and Lucide icons. Keep the complete project together: the app imports its records, source inventory, styles, fonts, and images. No backend setup is needed.

The mobile version includes a compact home dashboard, quick reminder access, contextual back navigation, selected bottom tabs throughout child screens, sticky profile tabs, a readable vertical relationship timeline, and bottom-sheet dialogs. All six profile sections and all 12 source-frame mappings remain accessible.

```sh
npm test
npm run build
npm run preview
```

## Explore

- Overview → contractor cards → the supplied complete contractor profile
- Contractors → **Mukesh Kumawat** → full profile with Overview, Business, Personal, Gifts, Family, and Events
- Reminders → birthdays / anniversaries or festivals → compose → recipients → review → simulated confirmation
- Favorites → saved contractor profiles
- AI → editable birthday and festival examples
- Profile → Natwar’s regional workspace
- Design review → all 12 original frames, original text inspector, and redesigned routes

The source only contains a detailed profile for Mukesh. Other contractors retain their supplied summary records; missing information is not invented.

## What works

Search, favorites, card/list views, profile tabs, calendar navigation, event actions, editable drafts, language/tone/length examples, template selection, filtered recipient selection, per-recipient customization, review and demo confirmations. Drafts, favorites, selections, and demo results persist in browser local storage.

All calling and WhatsApp actions are prototypes. **No messages are sent.** The language/tone examples are deterministic local drafts, not a connected AI model. Some supplied artwork contains unrelated names; it is kept in the original artwork library, while the default birthday preview uses the selected recipient.

## Source structure

| File                        | Purpose                                                                   |
| --------------------------- | ------------------------------------------------------------------------- |
| `src/main.tsx`              | Application entry point                                                   |
| `src/App.tsx`               | Application shell, shared UI components, and named feature components     |
| `src/data.ts`               | Typed contractor, recipient, profile, gift, event, and message content    |
| `src/domain.ts`             | Storage, selection, calendar, naming, and simulated delivery logic        |
| `src/styles.css`            | Responsive visual system, interactions, and mobile platform treatment     |
| `src/reference-theme.css`   | Reference-inspired typography, colors, gradients, and soft shadows        |
| `src/source-frames.json`    | All 853 original text layers, source frame/node IDs, and image references |
| `public/assets`             | Local image derivatives, fonts, and font license                          |
| `public/reference`          | Reconstructed source frame snapshots                                      |
| `source-manifest.json`      | Source counts and original file SHA-256                                   |
| `tests`                     | Source preservation and nontrivial selection/calendar/delivery checks     |
| `docs/FRAME-AUDIT.md`       | Frame-by-frame findings, treatments, and source discrepancies             |
| `docs/DEVELOPER-HANDOFF.md` | Integration points and implementation notes                               |
| `docs/design-tokens.json`   | Transferable design values                                                |

## Preservation

All original strings, duplicate options, counts, dates, and sensitive fields remain traceable in the source inspector. Original source values are not silently “corrected.” Meaningful product content is reorganized in the redesigned screens; repeated navigation strings, duplicate hidden paints, and ambiguous source aggregates remain in the exact reference inventory.

The separate `ContractorBhai-original-reference.zip` contains an untouched copy of `CB.fig` (including all 173 original embedded images), the decoded document, the source inventory, and checksum. It is a local handoff file and is not uploaded to the hosted prototype.

## Validation and limits

The TypeScript production build and six automated checks pass. UI checks cover profile sections, search, favorites, both messaging flows, custom messages, source mapping, responsive widths, and runtime console errors. See `docs/VALIDATION.md` for the final tested viewports.

The code includes viewport-safe spacing, 16px inputs, capability-gated hover, touch feedback, reduced motion, focus indicators, and native dialog focus handling. Device emulation cannot verify real iPhone/Android keyboard behavior, safe-area insets, or touch feel; those require physical-device QA.

## Credits

Design workflow informed by **unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), [repository](https://github.com/heydamir/unslop), CC BY 4.0, and [Emil Kowalski’s skills](https://github.com/emilkowalski/skills). Original ContractorBhai assets, content, and the visual reference are user-supplied. Anthropic Serif font files were supplied by the user. Inter and the retained Instrument Serif and unused DM Sans files include their SIL Open Font Licenses in `public/assets/`. Icons use Lucide’s ISC license.

### Latest mobile refinement

This edition includes a calmer type scale (27–28 px page titles, 20 px sections, 30 px summary figures), a full-width mobile search field with a 44 px clear target, and accessible scrollable profile segments. Anthropic Serif remains bundled locally; source data and frame mappings are preserved. Run `npm install` then `npm run dev:mobile`.
