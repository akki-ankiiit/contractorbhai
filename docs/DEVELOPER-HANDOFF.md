# Developer handoff

## Product and visual direction

ContractorBhai is a relationship workspace for regional managers working with contractors. The current local redesign follows the user's supplied mobile-app reference, with Anthropic Serif headings, Inter labels, warm white surfaces, peach/cream/ice-blue gradients, black actions, and blurred white and gray shadows. Identity, business performance, personal context, and messaging each have their own places.

The orange four-marker relationship arc and editorial figures are the shared signature. The core grid uses 4px spacing steps; business figures use tabular numbers. Photographs are from the original file. No generated image or invented contractor identity was added. The supplied Anthropic Serif font files now define the serif typography, paired with Inter for body copy and controls. See `REFERENCE-THEME.md` and `design-tokens.json`.

`src/reference-theme.css` is imported last. The legacy `--green` token names remain as compatibility aliases to the new neutral action palette; use `--accent` for the new peach-orange accent. This local edition is not published to the existing private Site.

## Route contract

Routes live after `#`. For example: `/#/contractor/mukesh?tab=business`.

| Route                                 | Behavior                                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/overview`                           | Original totals and four contractor summary cards                                        |
| `/contractors`                        | Five supplied profile records; card/list and search                                      |
| `/contractor/:id`                     | Full Mukesh profile or supplied summary for another named contractor                     |
| `/contractor/mukesh?tab=overview`     | Relationship journey, last meeting, summary, personal assessment, credit                 |
| `?tab=business`                       | CAC, ROI, sales, work quality, sites, expertise, education                               |
| `?tab=personal`                       | Media, body details, travel, health, other supplied personal fields                      |
| `?tab=gifts`                          | All 12 preferences and three visible redemption records; original heading count retained |
| `?tab=family`                         | All family fields, including blank Gifts/Tours fields marked not specified               |
| `?tab=events`                         | Four events, associated imagery, and two awards                                          |
| `/reminders?tab=birthdays`            | Birthday/anniversary list and June 2026 calendar                                         |
| `/reminders?tab=festivals`            | Diwali source record and November 2026 calendar                                          |
| `/compose?kind=birthday`              | Single-recipient message; anniversary context is derived from the selected source event  |
| `/compose?kind=festival`              | Festival message and live preview                                                        |
| `/recipients`                         | Search/filter/select named source recipients                                             |
| `/recipients?state=selected`          | Original two visibly selected records                                                    |
| `/recipients?state=larger`            | Larger-selection source aggregate retained without inventing missing identities          |
| `/recipients?state=personalised`      | Original per-recipient customization state                                               |
| `/recipients?state=all`               | Select supplied Hindu recipient records, with reversible selection                       |
| `/recipients?state=birthday`          | Single-recipient message review                                                          |
| `/success?kind=festival&reference=57` | Explicitly labeled source confirmation preview; no delivery is implied                   |
| `/success?kind=birthday&reference=1`  | Source birthday confirmation preview                                                     |
| `/favorites`                          | Browser-local favorites                                                                  |
| `/assistant`                          | Source AI navigation expanded into editable message examples                             |
| `/account`                            | Natwar’s supplied workspace identity                                                     |
| `/review`                             | Exact source text inspector, frame map, source snapshots, and inventory export           |

## Integration boundaries

`src/data.ts` is the source-data adapter. Replace local arrays with typed API responses while retaining stable contractor IDs and a separate source/origin identifier. The regional `Total` and `Active` metrics should be resolved by the data owner before they are calculated from production records; their source values conflict.

`src/domain.ts:createDelivery` validates input and returns an object with `simulated: true`. It performs no network call. Replace this boundary with a server-side delivery workflow after a real WhatsApp integration, explicit user confirmation, delivery receipts, and idempotency are designed. Never expose provider secrets in Vite environment variables delivered to the browser.

Keep individual message overrides keyed by recipient ID. Bulk select/deselect operates on the current filtered set and preserves selection outside it. Do not synthesize the 44 unknown recipient identities suggested by the original aggregate.

The language, length, and tone examples in `variantMessage` are local editable strings. A real model adapter should return a draft for review rather than immediately sending. Offer undo when replacing a draft. Keep source messages and original spelling available for audit.

Calling/WhatsApp contact controls explain that phone numbers were not supplied. Connect actual contact records to enable them. The “View PDF” source action opens the supplied document image; no original PDF was provided.

Browser-local storage keys begin with `cb:`. They hold prototype preferences and draft state only. Use an authenticated API, access control, audit logging, and a product-specific retention policy before using this design with live personal records.

## Accessibility and mobile

- Semantic headings, labels, definition lists, native checkboxes, and native dialogs
- Keyboard focus indicators, Escape-to-close dialogs, profile-tab arrow navigation, and skip link
- `prefers-reduced-motion` support; immediate navigation and restrained press feedback
- Safe-area bottom navigation, `dvh` dialogs, unrestricted zoom, 16px touch inputs
- Capability-gated hover and larger coarse-pointer hit targets
- No screen-wide horizontal scrolling at the tested widths

Before production: test with screen readers and real iOS/Android hardware, including large text, keyboard open, landscape, touch selection, low-end performance, and zoom. A desktop emulator does not verify these platform behaviors.

## Data discrepancies

See `FRAME-AUDIT.md`. The redesign keeps existing values intact and distinguishes source reference states from simulated current actions. It does not infer eligibility, creditworthiness, or behavior from personal, political, religious, or health fields.

The supplied profile includes sensitive personal content. Its presence in this prototype is preservation of the supplied design, not a recommendation to collect it. Access and field governance for a production rollout should be decided by the product/data owners.

## Build and deploy

`npm ci && npm test && npm run build` creates a static app in `dist`. Serve `dist` over HTTP. The `.openai/hosting.json` in this checkout identifies the private review Site. Remove Site identity before deploying a copied project to a different destination.

This handoff is an interactive frontend implementation. It is not a connected CRM or production messaging backend.
