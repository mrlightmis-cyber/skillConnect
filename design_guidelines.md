# SkillConnect Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Urban Company (service marketplace), Linear (minimal futuristic aesthetic), and Airbnb (trust-building profiles) while implementing the specified dark purple theme.

**Core Principle**: Minimal futuristic interface that builds trust through clean information hierarchy and seamless booking flows.

---

## Color Palette

### Dark Mode Primary (Default)
- **Background Base**: 220 25% 8% (deep bluish-black)
- **Background Elevated**: 265 30% 12% (dark purple surface)
- **Background Card**: 260 25% 15% (elevated purple-black)
- **Primary Purple**: 265 70% 65% (vibrant light purple for CTAs)
- **Accent Purple**: 280 60% 55% (darker purple for hover states)
- **Text Primary**: 0 0% 95% (off-white)
- **Text Secondary**: 0 0% 70% (muted gray)
- **Success**: 142 70% 50% (booking confirmations)
- **Warning**: 38 90% 55% (pending requests)
- **Border Subtle**: 260 20% 25% (card borders)

### Light Mode (Optional Toggle)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 265 70% 45%
- Text: 220 15% 15%

---

## Typography

**Font Families** (via Google Fonts CDN):
- **Display/Headings**: 'Inter', sans-serif (weights: 600, 700)
- **Body/UI**: 'Inter', sans-serif (weights: 400, 500, 600)
- **Monospace** (for pricing/IDs): 'JetBrains Mono', monospace (weight: 400)

**Scale**:
- Hero: text-5xl md:text-6xl font-bold
- H1: text-4xl font-bold
- H2: text-3xl font-semibold
- H3: text-2xl font-semibold
- Body Large: text-lg
- Body: text-base
- Small: text-sm
- Tiny: text-xs

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-20
- Card gaps: gap-4 to gap-6
- Grid gaps: gap-6 to gap-8

**Container Widths**:
- Full-width sections: max-w-7xl mx-auto
- Content sections: max-w-6xl
- Forms/focused content: max-w-2xl
- Cards: Natural width with max constraints

**Responsive Breakpoints**:
- Mobile-first: base (full width)
- Tablet: md:grid-cols-2
- Desktop: lg:grid-cols-3, xl:grid-cols-4

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed/sticky header with backdrop blur (backdrop-blur-xl bg-[background-base]/80)
- Logo left, search center (desktop), auth/profile right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16
- Border bottom: border-b border-[border-subtle]

### Cards & Profiles

**Provider Cards** (Grid/List views):
- Rounded corners: rounded-xl
- Background: bg-[background-card]
- Border: border border-[border-subtle]
- Padding: p-6
- Shadow: shadow-lg with purple glow on hover
- Layout: Avatar/image top, name/category, rating stars, pricing, quick actions
- Hover state: Subtle scale (hover:scale-[1.02]) and glow effect

**Service Category Cards**:
- Icon + label in 2-column grid (mobile) to 4-column (desktop)
- Glass morphism effect: bg-[background-elevated]/50 backdrop-blur
- Padding: p-8
- Interactive: cursor-pointer with hover:bg-[background-card] transition

### Buttons

**Primary CTA**: 
- bg-[primary-purple] text-white px-6 py-3 rounded-lg
- Hover: hover:bg-[accent-purple]
- Font: font-semibold

**Secondary**: 
- bg-[background-elevated] border-2 border-[primary-purple] text-[primary-purple]
- Hover: hover:bg-[primary-purple] hover:text-white

**Outline on Images**: 
- variant="outline" with backdrop-blur-md bg-white/10 border-white/30
- NO hover/active states (Button handles internally)

**Icon Buttons**: 
- Circular: rounded-full w-10 h-10 flex items-center justify-center
- Ghost style: hover:bg-[background-elevated]

### Forms

**Input Fields**:
- Background: bg-[background-elevated]
- Border: border border-[border-subtle] rounded-lg
- Padding: px-4 py-3
- Focus: focus:border-[primary-purple] focus:ring-2 focus:ring-[primary-purple]/20
- Dark mode consistent: text-[text-primary]

**Search Bar** (Hero/Global):
- Large: px-6 py-4 text-lg
- Rounded: rounded-full
- Icon left, filters button right
- Suggestion dropdown: absolute with backdrop-blur card

### Data Display

**Rating Stars**: 
- Gold/yellow stars: text-yellow-400
- Display: Filled stars + count (4.8 • 124 reviews)

**Badges**:
- Status: Verified, Top Rated, Available Now
- Style: px-3 py-1 rounded-full text-xs font-medium
- Colors: bg-[success]/20 text-[success] (verified), bg-[primary-purple]/20 text-[primary-purple] (top rated)

**Stats Grid** (Dashboard):
- 3-4 columns on desktop, 2 on tablet, 1 on mobile
- Cards: Number large (text-3xl font-bold), label small (text-sm text-[text-secondary])

### Dashboards

**Provider Dashboard**:
- Sidebar navigation (desktop) / bottom tabs (mobile)
- Sections: Overview stats, Pending bookings, Calendar, Earnings chart, Reviews
- Cards with glass morphism: bg-[background-card]/80 backdrop-blur

**Customer Dashboard**:
- Active bookings prominently displayed
- Quick actions: Find service, Favorites, History
- Minimal sidebar: Just profile and settings

### Booking Flow

**Step Indicator**:
- Horizontal stepper: Select Service → Choose Provider → Schedule → Payment → Confirm
- Active step: bg-[primary-purple], Completed: bg-[success], Pending: bg-[background-elevated]

**Calendar Picker**:
- Month view with available/unavailable dates
- Selected: bg-[primary-purple]
- Today: border-2 border-[primary-purple]
- Time slots: Grid of buttons for available hours

**Payment Section**:
- Payment method cards (UPI, Card, Wallet, Cash)
- Radio selection with icons
- Secure badge with lock icon
- Summary sidebar (mobile: bottom sheet)

---

## Animations

**Minimal, Purposeful Only**:
- Card hover: transition-transform duration-200 hover:scale-[1.02]
- Button press: active:scale-95
- Modal/drawer entry: Slide-in (transform) with fade (opacity)
- Loading states: Simple spinner, no complex animations
- Page transitions: Subtle fade (200ms)

**NO**: Excessive parallax, auto-playing carousels, bouncing elements

---

## Icons

**Library**: Heroicons (via CDN)
- Navigation: outline style
- Actions: solid style
- Sizes: w-5 h-5 (default), w-6 h-6 (prominent)

---

## Images

### Landing Page Hero
**Large Hero Image**: YES
- Full-width hero with gradient overlay (from background-base/80 to transparent)
- Background image: Service providers at work (montage/collage style)
- Placement: Behind hero text and search bar
- Height: min-h-[70vh] on desktop, min-h-[60vh] on mobile
- Text overlay: Centered, with large search bar

### Provider Profiles
- Profile photo: Circular avatar (w-24 h-24 or larger)
- Portfolio images: Grid gallery (2-3 columns)
- Service images: Rectangular cards showing work examples

### Category Icons/Illustrations
- Use illustration pack for service categories (electrician, plumber, etc.)
- Style: Minimal line art with purple accent color
- Placement: Category selection cards, empty states

### Trust Indicators
- Verification badge icons
- Payment method logos (UPI, card brands)
- Small business license/certification images where applicable

---

## Page-Specific Layouts

### Landing Page
1. **Hero**: Large image background, centered search, "Find Your Service" tagline
2. **Category Grid**: 8-12 popular services, 4-column desktop, 2-column mobile
3. **How It Works**: 3-step process with icons
4. **Featured Providers**: Horizontal scroll cards
5. **Trust Section**: Stats (providers registered, bookings completed, cities covered)
6. **CTA**: Join as provider or customer with split CTAs
7. **Footer**: Links, social, location selector

### Search/Discovery
- Filter sidebar (desktop) / bottom sheet (mobile)
- Results grid: 3-column desktop, 1-column mobile
- Map view toggle option
- Sort dropdown: Rating, Price, Distance, Availability

### Provider Profile Page
- Hero: Cover image + profile info (2-column: left image, right details)
- About section
- Services offered with pricing table
- Reviews with star breakdown
- Availability calendar
- Quick booking sticky CTA

### Booking Pages
- Progress stepper at top
- Form sections: left content, right summary card (desktop)
- Mobile: Stacked with sticky bottom CTA

**Key Principle**: Every page uses consistent dark purple theme, minimal futuristic aesthetic, and prioritizes clarity over decoration. Trust-building through clean information display, not visual clutter.