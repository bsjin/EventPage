# Design Guidelines: 2025 BigData Cell Summit

## Design Approach

**Reference-Based: Modern Popup Store × Event Platform Aesthetic**
Drawing inspiration from trendy brand activations (Glossier, modern popup stores) and contemporary event platforms (Luma, Partiful). The design should feel fresh, energetic, and distinctly un-corporate while maintaining clear information hierarchy.

**Core Principle**: Create excitement and anticipation through bold visual choices while keeping navigation intuitive and information accessible.

---

## Typography

**Primary Font**: Inter or DM Sans (Google Fonts)
- Headings: 700-800 weight, tight letter-spacing
- Body: 400-500 weight, relaxed line-height (1.6)

**Hierarchy**:
- Hero/Section Titles: text-5xl to text-6xl, font-bold
- Event Details: text-2xl to text-3xl, font-semibold  
- Body/Info: text-base to text-lg
- Labels/Metadata: text-sm, uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 24
- Section padding: py-16 md:py-24
- Component spacing: gap-8 to gap-12
- Card padding: p-6 to p-8

**Container Strategy**:
- Main content: max-w-7xl mx-auto
- Text content: max-w-3xl
- Full-width sections with inner containers

---

## Component Library

### Hero Section (Homepage)
- **Striking asymmetric layout** with large event title
- Gradient overlay on background
- Key info cards: Date, Location, 3-Part structure
- Bold CTA: "행사 일정 보기" / "팀 확인하기"

### Navigation
- Sticky top navigation with blur backdrop
- Links: 홈 | 1부 | 2부 | 3부 | 사진
- Admin icon/button (lock icon) in corner

### Team Display Cards (1부)
- Grid layout: grid-cols-2 md:grid-cols-3 gap-6
- Each card: Team name + color accent + member list
- Subtle border, rounded corners (rounded-xl)
- Hover: subtle lift effect (shadow increase)

### Game Scoreboard (1부)
- **Dynamic table design** with gradient headers
- Columns: 팀명 | 게임1 | 게임2 | 게임3 | 총점 | 순위
- Top 3 teams highlighted with trophy icons
- Real-time feel: subtle pulse animation on score updates
- Use contrasting row backgrounds for readability

### Event Info Cards (2부, 3부)
- Large icon/emoji for each part
- Time, location, venue details in structured format
- Map integration or location link
- Clean, card-based layout with generous padding

### Photo Gallery
- **Masonry or responsive grid** (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Lightbox on click for full view
- Upload button (admin only) - floating action button style
- Image aspect ratio: flexible, natural sizing

### Admin Modal/Panel
- Clean overlay with backdrop blur
- Password input: large, centered, minimalist
- Edit forms: well-spaced inputs with clear labels
- Save/Cancel actions: prominent, distinct styling

---

## Visual Treatment

**NOT specifying colors** - focusing on structure and hierarchy.

**Borders & Shadows**:
- Cards: border with shadow-sm, shadow-md on hover
- Tables: border-b on rows
- Modals: shadow-2xl

**Spacing & Rhythm**:
- Consistent section breaks with py-24
- Card grids with gap-6 to gap-8
- Forms with space-y-6

**Interactive Elements**:
- Buttons: rounded-lg, px-6 py-3, font-semibold
- Links: underline-offset-4, hover underline
- Inputs: rounded-lg, p-3, border focus states

---

## Images

**Hero Image**: YES - Full-width background image depicting vibrant tech/data visualization or team collaboration with gradient overlay. Should convey energy and innovation.

**Additional Images**:
- Team cards: Optional team avatars or icons
- Event venue images for 2부/3부 sections
- Photo gallery: User-uploaded event photos

**Image Treatment**:
- Hero: 60vh height, object-cover, with gradient overlay
- Cards: rounded-xl, aspect-video or aspect-square
- Gallery: natural aspect ratios, rounded-lg

---

## Page-Specific Layouts

**Homepage**: Hero + 3-card overview (1부/2부/3부) + Quick team standings preview

**1부 Page**: Team roster grid + Comprehensive scoreboard table + Admin score entry (password-protected)

**2부/3부 Pages**: Large venue card + Map/directions + Timeline details

**사진 Gallery**: Grid layout + Upload interface (admin) + Lightbox viewer

---

## Key UX Patterns

- **Admin Authentication**: Simple password modal, persists in session
- **Scoreboard Updates**: Auto-calculate rankings, highlight changes
- **Mobile-First**: Stack grids to single column, maintain readability
- **Loading States**: Skeleton screens for dynamic content
- **Empty States**: Friendly messages for no photos/scores yet

---

## Accessibility

- Semantic HTML throughout
- Focus states on all interactive elements
- ARIA labels for icons and dynamic content
- Keyboard navigation support
- Sufficient contrast ratios (checked later with colors)

---

This design balances **youthful energy** with **functional clarity**, creating an engaging event experience that feels modern and approachable while serving all necessary workshop coordination needs.