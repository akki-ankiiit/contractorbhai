# Frame-by-frame redesign and preservation audit

Source: `CB.fig`, 12 top-level frames, 5,539 nodes, 853 text layers, 173 embedded image files. The original file has not been edited.

| Source frame                                  | Design issues                                                                                            | Redesign treatment                                                                                                                                                             |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01 · `1:64` · Overview                        | Crowded contractor cards; competing rings, icons, bars and badges; inconsistent data hierarchy.          | Separate identity, business metrics and relationship metadata. Keep source totals and all four contractor records. Responsive table on desktop and touch cards on mobile.      |
| 02 · `1:707` · Contractor profile             | 7,642 px profile; unrelated personal and business data intermixed; inconsistent ratings and charts.      | Persistent identity header and section navigation. Group relationship, sales, work quality, personal details, family, gifts and events. All original fields remain accessible. |
| 03 · `1:2559` · Birthday reminders            | Calendar, list and tabs compete; birthdays and anniversaries are hard to scan.                           | List-first reminders with a calendar alongside on desktop and expandable on mobile. Explicit event type and contextual compose action.                                         |
| 04 · `1:2948` · Festival reminders            | Festival tab and birthday controls overlap; source November date does not match a conventional calendar. | Dedicated festival context, original event date retained, real month navigation, clear bulk-compose path.                                                                      |
| 05 · `1:3230` · Birthday composer             | Preview appears before all choices; oversized template; duplicate message type and language options.     | Composer settings and live preview side by side, stacked on mobile. Preserve source message, all templates, language and tone options; disambiguate duplicate variants.        |
| 06 · `1:3389` · Festival composer             | Festival compose uses same oversized layout; recipient step not clear.                                   | A three-step compose, recipients, review path; editable text and template preview.                                                                                             |
| 07 · `1:3513` · Recipients - selected         | Selection state competes with send action; search and filter relationships unclear.                      | Labeled checkboxes, search, persistent selection count, separate review action.                                                                                                |
| 08 · `1:4044` · Recipients - larger selection | Larger selection not reconciled with visible recipient identities.                                       | Preserve +54 as source reference; interactive selections count only named source records.                                                                                      |
| 09 · `1:4575` · Personalised recipients       | Expanded personalization makes selection list difficult to navigate.                                     | Per-recipient customization drawer, independent of selection; retain original personalized message and recipient metadata.                                                     |
| 10 · `1:4807` · Bulk message confirmation     | Success screen too long; no clear summary or return path.                                                | Compact result, message previews in disclosure, count summary and clear return. Review mode retains original 57-contractor claim.                                              |
| 11 · `1:4910` · Recipients - select all       | Select-all and deselect-all state is not obvious; footer truncates names.                                | Visible selected count and reversible bulk toggle over filtered recipients. Never invent missing identities.                                                                   |
| 12 · `1:5459` · Birthday confirmation         | Confirmation repeats full compose preview and pushes the next step away.                                 | Concise confirmation with optional full preview. Source message and template stay available.                                                                                   |

## Source discrepancies retained

- Dashboard shows Total 50 and Active 279. No mathematical correction has been assumed.
- Last updated 20 May 2026 precedes last meeting 26 May 2026. Relative “3 days ago” is preserved as a source value rather than recalculated from the current date.
- Relationship heading says 8 months while Aug–Dec ‘24 dates and elapsed days do not form a consistent timeline.
- `Redeemed Gifts (4)` contains three visible gift records. The count and all three records are retained.
- `31 Nov 2025` is not a valid calendar date. It remains verbatim on the event.
- Source reminder states use “Today” for 2 Jun and a festival on 2 Nov; these are reference dates, not the device’s current date.
- Religion filters, personal ratings, health details and political/religious preferences are source content. No additional inference or scoring is performed.
- Recipient strips show +10 and +54; the success state claims 57 contractors, while only 13 named recipients are supplied. Interactive actions operate on those named records; review snapshots preserve every aggregate claim.
- Source birthday artwork contains other names and stock templates. Original artwork is retained in the template library; a text-based preview uses the selected recipient without modifying source assets.
- Two “Personalised - 2” variants and two Marathi options occur. Their original labels are preserved in the source inspector and variants are distinguished with suffixes in the interactive controls.
- “ISAREL BHAI” occurs inside the personal message while the recipient is “ISRAEL BHAI”. Both are retained as supplied.
- Source gross margin and sales charts include ambiguous or unlabeled figures. Figures remain available as raw source data; no currency/unit interpretation is invented.

## Data preservation

`src/source-frames.json` contains every one of the 853 source text layers, with Figma node ID, frame, visibility and the original string. Hidden and repeated layers are retained. All 173 original images and the full decoded document are in the handoff reference archive. The runtime asset set contains the 97 image references used in visible frames or retained as hidden paint variants.

## License credit

Design workflow informed by unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), [source](https://github.com/heydamir/unslop), CC BY 4.0, and Emil Kowalski’s design-engineering skills. Original ContractorBhai materials remain the user’s supplied materials.
