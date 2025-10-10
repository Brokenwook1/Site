# Design Guidelines: Furniture Upholstery Cleaning Website - Krasnodar

## Design Approach
**Reference-Based Approach** drawing from successful local service businesses like TaskRabbit, Handy, and Thumbtack. Focus on trust-building through visual proof and accessibility of contact methods.

## Core Design Principles
1. **Trust First**: Clean, professional aesthetic that reassures customers
2. **Visual Proof**: Before/after transformations as primary conversion driver
3. **Immediate Action**: Multiple clear paths to contact/book service
4. **Local Connection**: Emphasize Krasnodar presence and local expertise

## Color Palette

**Primary Colors:**
- Fresh Blue: 210 85% 45% (trust, cleanliness)
- Deep Navy: 215 25% 20% (professionalism, depth)

**Accent Colors:**
- Success Green: 145 65% 45% (clean results, freshness)
- Warm Orange: 25 90% 55% (CTAs, urgency for bookings)

**Neutrals:**
- Light backgrounds: 210 20% 98%
- Text: 215 20% 25%
- Borders: 210 15% 88%

## Typography
- **Headlines**: Montserrat (700, 600) - bold, trustworthy
- **Body**: Inter (400, 500) - clean, readable
- **Accent**: Montserrat (500) - CTAs and labels

**Scale:**
- Hero headline: text-5xl lg:text-7xl
- Section titles: text-3xl lg:text-5xl
- Body: text-base lg:text-lg
- Small text: text-sm

## Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 lg:py-24
- Container: max-w-7xl mx-auto px-4
- Grid gaps: gap-6 lg:gap-8
- Card padding: p-6 lg:p-8

## Page Structure & Components

### 1. Header/Navigation
- Sticky navigation with logo left, phone number (prominent) and contact button right
- Transparent on hero, solid white on scroll with shadow
- Mobile: Hamburger menu with phone number always visible

### 2. Hero Section (80vh)
- Full-width background image showing clean, bright sofa in modern interior
- Dark overlay (bg-black/40) for text readability
- Centered content with headline + subheadline + dual CTA (primary: "Заказать уборку", secondary: "Рассчитать стоимость")
- Trust indicators: "5+ лет в Краснодаре" | "1000+ довольных клиентов" | "Гарантия результата"

### 3. Services Section
- 2-column grid (lg:3-column) of service cards
- Each card: Icon, service name, brief description, starting price
- Services: Диваны, Кресла, Матрасы, Ковры, Автомобильные сидения, Офисная мебель
- Hover: subtle lift effect (translate-y-1)

### 4. Before/After Gallery
- Prominent section with compelling results
- Image comparison slider for 4-6 key transformations
- 2-column grid on desktop, single column mobile
- "Посмотреть все работы" link

### 5. Why Choose Us
- 4-column grid (2-column tablet, 1-column mobile)
- Icons with benefits: Профессиональное оборудование, Экологичные средства, Быстрый выезд, Гарантия качества
- Each with 2-3 line description

### 6. Pricing Section
- Clean pricing table or card layout
- Transparent pricing for common items
- "Точная стоимость после осмотра" disclaimer
- CTA: "Вызвать оценщика бесплатно"

### 7. Process Steps
- 4-step visual timeline (horizontal on desktop)
- Steps: Звонок → Оценка → Чистка → Результат
- Simple icons and brief text for each

### 8. Contact/Booking Form Section
- 2-column layout: Form left, contact info + map right
- Form fields: Имя, Телефон, Тип мебели (dropdown), Комментарий
- Contact info: Phone (large, clickable), Address, Hours
- Embedded map placeholder for Krasnodar location

### 9. Footer
- 3-column: Services links, Contact info, Social + Newsletter
- Payment methods icons
- License/registration info
- Copyright and policy links

## Component Specifications

**Buttons:**
- Primary: bg-orange rounded-full px-8 py-3 text-white font-medium
- Secondary: variant="outline" with backdrop-blur-md on images
- Mobile: Full width w-full on forms

**Cards:**
- White background, rounded-2xl, shadow-sm
- Hover: shadow-lg transition

**Forms:**
- Input fields: border-2 rounded-xl px-4 py-3
- Focus state: border-blue outline-none
- Labels: text-sm font-medium mb-2

**Images:**
- Hero: Bright, clean living room with pristine sofa
- Before/After: Real client results showing dramatic transformations
- Service icons: Simple, modern illustrations (cleaning-related)
- All images: object-cover with proper aspect ratios

## Responsive Behavior
- **Mobile (< 768px)**: Single column, stacked CTAs, larger touch targets (min 44px)
- **Tablet (768-1024px)**: 2-column grids, adjusted spacing
- **Desktop (1024px+)**: Full multi-column layouts, expanded images

## Trust Elements
- Customer reviews/testimonials with photos and names
- Licenses and certifications badges
- Money-back guarantee seal
- Secure payment icons
- Real phone number (prominently displayed throughout)

**Animations:** Minimal - subtle hover effects, smooth scroll, form validation feedback only. No distracting motion.