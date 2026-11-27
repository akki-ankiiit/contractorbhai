# Run the mobile React version locally

This package is a complete React + TypeScript project with Vite. It includes the original app data, all local images and fonts, the responsive desktop app, and a dedicated mobile preview. It needs no sign-in, API key, database, or backend service.

## Start

1. Install Node.js 20.19+ or 22+ if it is not already installed.
2. Extract the downloaded React source ZIP and open a terminal in its extracted project folder.
3. Run:

```sh
npm install
npm run dev:mobile
```

The browser opens the mobile preview at `http://localhost:5173/mobile.html`. If the port is in use, Vite chooses another port; use the URL printed in the terminal and append `/mobile.html` if necessary. Keep that terminal running while reviewing the app. Stop it with Ctrl+C.

Choose a 360, 390, or 430 px phone width, then use the screen picker or the app's own navigation. **Open full screen** opens the responsive app directly. You can also use `npm run dev` and open the printed URL.

## Edit

| File                        | Purpose                                                        |
| --------------------------- | -------------------------------------------------------------- |
| `src/App.tsx`               | Main React app, shared controls, screens, and navigation       |
| `src/mobile.css`            | Mobile layouts and touch-sized controls                        |
| `src/styles.css`            | Shared design system and responsive styles                     |
| `src/reference-theme.css`   | Reference typography, gradients, colors, and soft shadows      |
| `src/ProfileDetails.tsx`    | Media interests, work-quality ratings, galleries, photo viewer |
| `src/profile-details.css`   | Editorial profile cards, original-photo galleries, ratings     |
| `src/mobile-navigation.css` | Floating liquid-glass-style dock and separate More control     |
| `src/data.ts`               | Typed product records and content                              |
| `src/domain.ts`             | Selection, storage, calendars, and simulated delivery          |
| `src/mobile-preview.ts`     | Phone preview size and screen controls                         |
| `mobile.html`               | Dedicated phone preview entry                                  |
| `public/assets/`            | Local fonts and images                                         |

Keep these files together. `App.tsx` is a React component written in TypeScript and depends on the other project files.

```sh
npm test
npm run build
npm run preview
```

## Mobile treatment

The current theme follows the user's supplied visual reference: Anthropic Serif and Inter, warm white cards, peach/cream/ice-blue gradients, black actions, and soft blurred shadows. All original records are preserved. Mobile includes quick reminder access on Home, a contextual back button on detail screens, bottom navigation that stays selected within profiles and messaging, sticky profile tabs, a readable vertical relationship timeline, 44–48 px action targets, and bottom-sheet dialogs. The source inspector still maps all 12 original frames and retains all 853 text layers.

The reference-theme browser checks cover 320, 360, 390, and 430 px widths across 15 routes (60 checks), with no horizontal page overflow or broken images. Preview width controls, the screen picker, navigation, and the mobile menu have also been exercised. All six automated checks and the production build pass.

Physical iPhone/Android keyboard behavior, safe-area insets, and touch feel still require real-device testing. Calling, WhatsApp delivery, authentication/CRM, and live AI are not connected; message delivery is explicitly simulated.

This local source package does not change the existing private hosted deployment.
