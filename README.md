# 🐾 Mitra — A world for pets

A Next.js (App Router) + React + TypeScript UI built from the Mitra design screens.
Styled with Tailwind CSS, icons by `lucide-react`, fonts **Fredoka** (display/logo) and
**Nunito** (body) via `next/font`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Screens / routes

| Route                      | Screen                                             |
| -------------------------- | -------------------------------------------------- |
| `/`                        | Welcome / Create Account                           |
| `/onboarding/pet-type`     | Step 1 — "Let's add your pet" (pet type selection) |
| `/onboarding/pet-details`  | Step 2 — "Tell us about your dog" (details form)   |
| `/home`                    | Home feed                                          |

**Flow:** Welcome → Create Account → pet-type → pet-details → Home.
(Sign In / Skip jump straight to Home for the demo.)

## Where things live

```
app/
  page.tsx                     Welcome screen
  onboarding/pet-type/         Step 1
  onboarding/pet-details/      Step 2
  home/                        Home feed
components/
  Logo.tsx                     Reusable "mitra" wordmark (forest | dark | coral variants)
  welcome/FeatureStrip.tsx
  onboarding/ProgressBar.tsx, PetTypeCard.tsx
  home/StoryRail.tsx, PostCard.tsx, BottomNav.tsx
lib/data.ts                    Mock feed, stories, pet types, form options
tailwind.config.ts             Brand tokens (forest / coral / amber / cream / bark)
```

## Notes

- Pet photos are represented with emoji + gradient placeholders so the project runs
  offline with no external image dependencies. Swap them for real `<Image>` assets
  by dropping files in `public/` and updating `lib/data.ts`.
- The logo's animal-letter treatment from the welcome art is rendered as a styled
  wordmark (the photographic version was a static asset in the mockups).
