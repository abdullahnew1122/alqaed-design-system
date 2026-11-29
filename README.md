# Al-Qaed Design System · القائد

React components, design tokens and a Storybook for the Al-Qaed super-app (Loyalty, Promoter, Sales, Agriculture). Everything is generated from the Figma variables and built to work in **Arabic (RTL) and English (LTR)**, **light and dark**, and **three brands**.

**Stack:** React 19 · TypeScript · Tailwind CSS v4 · React Aria Components · tailwind-variants · Storybook 10 · Vitest (browser) · lucide-react

## Run it

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
npm test                 # every story as an interaction + accessibility test (Chromium)
npm run typecheck
```

The Storybook toolbar has toggles for **Brand** (Loyalty / Promoter / Agri), **Theme** (light / dark), **Language** (English by default; switch to عربي to flip to RTL) and **Viewport** (360 · 390 · 430 · tablet · desktop).

## Tokens

`tokens/figma-variables.json` is the export of the Figma variables (5 collections: Primitives, Brand, Color, Spacing/Radius, Language). `npm run tokens` turns it into:

| Output | What it is |
| --- | --- |
| `src/styles/tokens.css` | CSS variables `--aq-*`, switched by `[data-brand]`, `[data-theme]` and `[lang]` |
| `src/i18n/strings.generated.ts` | Every `content/*` string in Arabic and English |
| `src/tokens/tokens.generated.json` | Raw resolved values |

Tailwind reads the variables through `@theme`, so the classes are semantic: `bg-surface`, `text-fg-secondary`, `border-line-default`, `bg-accent`, `type-title-lg`, `shadow-card` and so on.

## Using the components

```tsx
import { AlQaedProvider, Button, PhoneField } from '@alqaed/ui';

<AlQaedProvider brand="loyalty" theme="light" locale="ar">
  <PhoneField label="رقم الموبايل" />
  <Button>متابعة</Button>
</AlQaedProvider>
```

`AlQaedProvider` sets `data-brand`, `data-theme`, `lang` and `dir` on one wrapper and provides the i18n context.

## Components

| Group | Components |
| --- | --- |
| Actions | Button, IconButton, FAB, Link, Spinner, ToggleButton |
| Forms | TextField, PhoneField, PasswordField, SearchField, TextArea, Select, DateField, OTPInput, NumberStepper |
| Selection | Checkbox, CheckboxGroup, Radio, RadioGroup, RadioCard, Switch, Slider, SegmentedControl, ChipGroup |
| Data display | Badge, MerchantStatus, CountBadge, Avatar, AvatarGroup, Divider, ListItem, Card, SectionHeader, KeyValueRow |
| Feedback | Alert, Toast, ProgressBar, ProgressCircle, Skeleton, EmptyState, ErrorState, PermissionState, OfflineBanner |
| Navigation | StatusBar, AppBar, PageHeader, PaginationDots, BottomNav, Tabs, Stepper |
| Overlays | BottomSheet, Modal, AlertDialog, Menu, Tooltip, Calendar |
| Loyalty | PointsHero, PointsChip, WheelCard, ProductChip, LuckyWheel, ScanFrame, ScanResult, TransactionRow, GiftCard, GiftQR, Celebration |
| Field ops | MerchantCard, MerchantHeader, ShiftCard, OnlineToggle, VisitCard, CodingRequestCard, ApprovalBar, PhotoTile, LocationField, Timeline |
| Map | MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard |
| Dashboards | KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader |

There are also full-screen templates under **Templates** (Loyalty home, Promoter home, Sales manager, Login, Approvals, Empty list).

## Redesign v2 (Nov 2026)

Synced with the redesigned Figma file:

- **App Bar** sits on the canvas (no coloured band) with round white 44px buttons and a gradient avatar.
- **Bottom Nav** is white with a rounded top and a raised, labelled gradient button (Scan / Add). Managers get five tabs.
- **Points Hero**, **Shift Card** and the new **Summary Hero** are gradient cards (radius 28) with the main action inside the card.
- **Wheel Card** shows Played (green check), Ready (pale gold, "Play now") and Locked (lock + mini progress).
- **Transaction Row** has a tinted icon tile and value chip, and rows are grouped in a **Group List** card.
- New **Shortcut** (56px, four per row), **Quick Action** and **Challenge Card** (weekly challenge).
- `app-bar/*` tokens now alias the canvas, and the Marketing hero is gold like Loyalty. `layout/direction` (RTL/LTR) comes from the Language collection.
- **Templates › Screens** has the new loyalty, promoter and manager homes, plus a loading / empty / error / offline states board.

## Rules baked in

- Text on gold is always ink, never white.
- Numbers use Outfit with tabular, Western digits, even in Arabic. Signed values (`+250`, `−12%`) are wrapped in `dir="ltr"` so the sign stays in front.
- Directional icons use the `rtl-mirror` utility.
- Offline states are grey, never red.
- Motion respects `prefers-reduced-motion`.

## Accessibility

Each story runs through axe in `npm test`. ARIA, naming and structure rules fail the build. Colour contrast, plus a few rules that only trip because the catalogue shows many app bars on one page, are reported as **needs review** in the Accessibility panel instead.

A few Figma colour tokens fall short of WCAG AA (4.5:1) for small text and should be adjusted in Figma:

- `text/muted` `#8C8576` on white: 3.66:1
- white on `status/positive/solid` `#22A861`: 3.06:1
- ink on `status/warning/solid` `#D9850B`: 4.38:1

The **Foundations › Colors** page has a live contrast table for every pairing.

## Deploy

- **Vercel:** import the repo. `vercel.json` already sets the install command (`npm ci`), the build command (`npm run build-storybook`) and the output directory (`storybook-static`).
- **GitHub Pages (fallback):** go to Settings › Pages, set Source to GitHub Actions, then run the *Storybook → GitHub Pages* workflow.

## Fonts

Shubbak (Arabic) is bundled in `src/assets/fonts`. Outfit (Latin and digits) comes from `@fontsource-variable/outfit`.
