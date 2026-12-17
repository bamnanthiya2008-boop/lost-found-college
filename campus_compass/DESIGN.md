---
name: Campus Compass
colors:
  surface: '#f8f9ff'
  surface-dim: '#d5dae6'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e9eefa'
  surface-container-high: '#e3e8f4'
  surface-container-highest: '#dde3ef'
  on-surface: '#161c24'
  on-surface-variant: '#44474e'
  inverse-surface: '#2b313a'
  inverse-on-surface: '#ebf1fd'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4c5e84'
  primary: '#001333'
  on-primary: '#ffffff'
  primary-container: '#14284b'
  on-primary-container: '#7d90b9'
  inverse-primary: '#b4c6f2'
  secondary: '#7f5700'
  on-secondary: '#ffffff'
  secondary-container: '#fdba45'
  on-secondary-container: '#6f4b00'
  tertiary: '#001810'
  on-tertiary: '#ffffff'
  tertiary-container: '#002f22'
  on-tertiary-container: '#609b84'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#b4c6f2'
  on-primary-fixed: '#041b3d'
  on-primary-fixed-variant: '#34466b'
  secondary-fixed: '#ffdeae'
  secondary-fixed-dim: '#fdba45'
  on-secondary-fixed: '#281900'
  on-secondary-fixed-variant: '#604100'
  tertiary-fixed: '#b2f0d5'
  tertiary-fixed-dim: '#96d3b9'
  on-tertiary-fixed: '#002116'
  on-tertiary-fixed-variant: '#10503d'
  background: '#f8f9ff'
  on-background: '#161c24'
  surface-variant: '#dde3ef'
typography:
  headline-xl:
    fontFamily: Newsreader
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-badge:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system serves higher education institutions, student affairs divisions, and campus safety teams managing lost and found inventories. The UI balances collegiate authority with approachable hospitality, replacing the anxiety of lost property with an efficient, reassuring recovery experience.

The visual style blends **Modern Collegiate** with **Tactile Utility**: structured institutional layouts grounded by warm paper-like surfaces, academic badge aesthetics, precise metadata chips, and crisp collegiate micro-details. The experience feels institutional without being bureaucratic, and welcoming without sacrificing clarity or security.

## Colors

The color palette establishes an authentic academic identity:
- **Primary (`#14284B`)**: Collegiate Navy. Anchors navigation, header surfaces, primary actions, and formal verification banners.
- **Secondary (`#D99B26`)**: Heritage Gold / Amber. Deployed for status highlights, badge borders, verified item matches, and prominent discovery callouts.
- **Tertiary (`#306B56`)**: Library Ivy Green. Communicates successful returns, claimed verification steps, and safe custodial possession.
- **Neutral (`#5A606A`)**: Slate Graphite. Provides balanced, accessible reading contrast against light parchment-tinted surfaces (`#F8F9FA` base canvas and `#FFFFFF` cards).

## Typography

The type system pairs an academic editorial serif with a crisp, welcoming sans-serif:
- **Newsreader** handles editorial and display headlines, evoking university publications, institutional tradition, and academic gravity.
- **Plus Jakarta Sans** powers interactive UI, metadata, item catalogs, and form fields, ensuring high legibility on mobile viewports for quick scanning between classes.
- Use `label-badge` with uppercase styling for faculty tags, hall numbers, building identifiers, and custody validation tags.

## Layout & Spacing

The layout employs a responsive 12-column grid system across desktop (`>= 1024px`), reflowing to an 8-column layout on tablet (`768px - 1023px`), and a 4-column fluid layout on mobile (`< 768px`).

- **Grid & Alignments:** Item cards and registry filters conform strictly to column spans (e.g., 3-column catalog cards on desktop, 6-column on tablet, full-width 4-column on mobile).
- **Rhythm:** Dynamic vertical stacking uses `space-md` for standard card metadata groups and `space-xl` for distinct campus zone boundaries (e.g., "Library Lockers" vs. "Student Union Desk").
- **Dense Views:** Data-heavy custody logs and intake lists compress using `space-xs` and `space-sm` padding for quick administrative auditing.

## Elevation & Depth

Visual hierarchy uses clean tonal containment paired with low-contrast academic line work rather than aggressive drop shadows:

- **Level 0 (Canvas):** Soft archival off-white tint (`#F8F9FA`).
- **Level 1 (Cards & Modules):** Pure white surface (`#FFFFFF`) with a subtle 1px border (`#E2E6EC`) and a diffused warm-tint shadow (`0 1px 3px rgba(20, 40, 75, 0.04)`).
- **Level 2 (Active/Hover/Flyouts):** Lifted card appearance with enhanced outline clarity (`#CBD3DF`) and elevated warm shadow (`0 8px 20px rgba(20, 40, 75, 0.08)`).
- **Level 3 (Modal / ID Verification Overlays):** Grounded by a 60% opacity navy backdrop veil (`rgba(20, 40, 75, 0.6)`) with high-depth diffusion (`0 16px 36px rgba(20, 40, 75, 0.16)`).

## Shapes

The design system adopts **Soft (0.25rem / 4px base)** geometry to reinforce structured institutional stationery and archival cards:
- **Base Components (Inputs, Buttons, Cards):** `rounded` (4px) maintains a tailored, classic paper-slip feel.
- **Badges & Campus Micro-tags:** `rounded-lg` (8px) for faculty/building tags and claim pills, softening their appearance against the structured grid.
- **Interactive Checkpoints & Avatars:** Fully circular only for verified student profile pictures and campus precinct map markers.

## Components

### Buttons
- **Primary:** Solid Collegiate Navy (`#14284B`) background with white label text, 4px border radius, and `space-sm` vertical by `space-lg` horizontal padding.
- **Secondary (Campus Action):** Heritage Gold (`#D99B26`) fill with navy text, reserved for "Report Found Item" and "Claim Verification" triggers.
- **Tertiary / Outline:** White background with 1px border (`#CBD3DF`), transitioning to navy border and tinted background on hover.

### Badges & Chips
- **Building & Faculty Badges:** Small pill badges with 1px borders. Navy tint for Academic Faculties (`#EEF3FA` background, `#14284B` text), Amber tint for Transit & Athletics (`#FEF8EC` background, `#9C6A0C` text).
- **Status Tags:** Green chip (`#EBF5F0`, `#225843` text) for "Item Reunited"; Amber chip (`#FEF8EC`, `#9C6A0C` text) for "Under Verification"; Slate chip (`#F1F3F6`, `#4B535E` text) for "In Storage Vault".

### Input Fields & Selects
- Inputs feature a 1px border (`#D5DBE3`) with 4px corners, using 14px `Plus Jakarta Sans`.
- Focus states apply a crisp 2px Collegiate Navy ring with no offset blur.
- Building/Room selectors feature integrated micro-icons indicating faculty affiliation.

### Cards
- **Lost & Found Inventory Item:** White surface with 1px border (`#E2E6EC`), containing item thumbnail, `headline-md` title, location chip (e.g., "Main Library · 2nd Floor"), and discovery timestamp.
- **Student ID Verification Banner:** Embedded badge module with subtle gold border accent (`#F0D7A4`), containing student credential status, photo thumbnail spot, and official SSO institutional badge.

### Lists & Custody Logs
- Alternating subtle row backgrounds (`#FFFFFF` and `#FAFCFF`) separated by crisp hairline dividers (`#EDF1F7`).
- Structured key-value pairs for item description, intake officer ID, and chain-of-custody transfer records.