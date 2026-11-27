# Reference theme

The user supplied an Orbix Studio mobile-app image and asked for its visual language to be applied to ContractorBhai. This theme supersedes the earlier green treatment for the local React edition. Original records, images, features, and frame mappings remain intact.

## Direction

- **Product:** a contractor relationship workspace for regional managers.
- **Character:** light, tactile, editorial.
- **World:** a private relationship notebook with softly lit white pages.
- **Moments:** pastel light around relationship milestones, with white cards and black actions above it.
- **Signature:** the four-marker orange relationship arc, accompanied by serif figures and quiet sans-serif labels.

## Type and color

**Anthropic Serif** uses the exact OpenType files provided by the user. Display Regular serves larger headings and figures; Text Regular serves contractor names, and Text Medium serves smaller contextual headings. **Inter** remains the companion for body copy and controls. All fonts are bundled in `public/assets/`, so the app makes no external font requests at runtime. The Anthropic Serif files are user-supplied; the Inter license is included alongside its font file.

Anthropic Serif is used at regular weight for titles, section headings, contractor names, and prominent numbers. Inter carries body copy, controls, labels, and supporting data. Mobile page titles use 27–28 px, section titles 20 px, profile names 25–26 px, and body copy 14 px with 12–13 px supporting text. Summary metrics use 30 px; the relationship-moments number is the only 44 px editorial figure. Inputs remain 16 px. Desktop titles use 36 px and section titles 22 px. Short navigation labels use 10 px inside large touch targets. Source artwork retains its own embedded typography.

The palette uses warm white `#F2F1ED` beneath white `#FFFFFF` cards, text `#20201F`, secondary text `#72726E`, peach-orange `#EE8843`, and subdued cream, peach, and ice-blue gradients. Black actions are `#131312`. Gradients sit behind key content; text stays dark and solid.

## Surface and interaction treatment

| Before                                         | After                                                        | Why                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| One sans-serif family across titles and labels | Anthropic Serif display text paired with Inter               | Reproduce the reference's editorial hierarchy                         |
| Green borders and actions                      | White cards, black pill-shaped actions, orange chart accents | Match the supplied theme                                              |
| Firm card outlines                             | Blurred white highlights and low-opacity gray shadows        | Give the requested soft depth                                         |
| Compact reminder strip                         | A pastel milestone area with the four supplied occasions     | Give the reference's central visual a truthful ContractorBhai subject |
| Generic people/calendar navigation icons       | Lucide ContactRound, CalendarHeart, and NotebookPen          | Give each destination a clearer identity                              |

The main card shadow is `0 -4px 16px #FFFFFF80, 0 10px 28px #40382C0A`. White control surfaces use `0 0 24px #FFFFFFED, 0 8px 24px #33332A09`. Black actions use softly blurred inset highlights and a low-opacity outer shadow. There are no solid offset shadows.

Cards use 20–24 px corners; dialog sheets use 28 px top corners. A 4 px spacing scale supports 16–24 px internal padding and 20 px mobile page margins. Navigation uses a blurred floating white surface. The four markers on the milestone arc refer to the four supplied occasions; the arc is decorative and does not represent an invented progress percentage.

Controls retain immediate press feedback, keyboard focus, reduced-motion support, and capability-gated hover. The redesign adds no looping motion. CSS backdrop blur is limited to small sticky surfaces and modal backdrops.

## Implementation

`src/reference-theme.css` is imported after `styles.css` and `mobile.css`. It holds the theme, while the existing files retain the layout and mobile platform behavior. The existing `--green` names are compatibility aliases for neutral action colors; new code should use the semantic `--text`, `--secondary`, `--surface`, `--canvas`, and `--accent` tokens. `docs/design-tokens.json` records the current values.

The app is a local frontend prototype. The existing private hosted deployment was not changed by this visual revision. Use `npm install` then `npm run dev:mobile` to review the updated edition without sign-in.

## Search, sections, and type refinement

The mobile directory gives search its own full-width 56 px row. Its fully rounded capsule uses a soft white-to-ivory gradient, a 21 px Lucide search icon, 16 px Anthropic Serif Text, and a white focused state with a quiet curved outer ring. The same font and capsule shape are used for desktop workspace search. The clear control has a 44 px target and returns focus to the input. Profile counts and view controls sit below search. Search uses the existing contractor/recipient filtering and preserves every original record.

Profile sections use a fully pill-shaped recessed track and a raised white capsule for the selected segment. Each tab has a minimum 44 px height and 15 px Anthropic Serif Text labels. Narrow screens scroll within the track; the selected section is revealed without scrolling the document. Arrow keys, Home, and End use a single keyboard tab stop and linked tabpanel semantics. Selection is immediate, including for reduced motion. Section changes preserve focus and document position; inherited smooth scrolling and content anchoring are disabled for this interaction.

Page titles, names, section headings, empty states, and dashboard figures were reduced throughout the app while retaining the supplied Anthropic Serif. Long panel headings can share a second row with their metadata, avoiding compressed text beside badges.

The canvas is a slightly darker warm white (#F2F1ED), with white cards above it. Softer white highlights and a low-opacity blurred shadow keep card edges visible without firm borders. Sticky chrome matches the new canvas.

## Profile-card destination and restored navigation

Contractor cards on Home and in the directory, table rows, and workspace search open the supplied complete Mukesh Kumawat profile directly. This is the source's complete profile demo; source contractor records remain unchanged. The partial-profile summary screen is skipped when opening a card. Overview, Business, Personal, Gifts, Family, and Events retain their original separate views.

The bottom navigation follows the glass-dock reference: four destinations share a translucent capsule, with a separate circular More control. The material uses 20 px backdrop blur, saturation, bright inset edges, and blurred shadows. The selected destination has a neutral frosted highlight and a lightly filled rounded icon. Labels use Inter at 10 px (9 px on the narrowest screens), with targets at least 56 px high. Reduced transparency and increased contrast receive more opaque surfaces.

## Profile details

`src/ProfileDetails.tsx` and `src/profile-details.css` redesign Media & hobbies and Premiumness & work quality. Three compact social ratings share one quiet surface; dream purchases, favorite channels, films, and landmark sites use original images with individual captions. Scores retain their original numeric fractions and add a four-step visual scale. Work-quality rows pair Anthropic Serif Text with consistent Lucide icons and Inter notes. Expertise and education have dedicated layouts. Every photo opens an accessible native dialog with Escape dismissal and focus restoration. Original records, values, notes, and assets are unchanged; presentation labels correct spelling and simplify wording.

`src/mobile-navigation.css` is loaded after the theme and profile-detail styles. Keep these modules with the complete React source package.
