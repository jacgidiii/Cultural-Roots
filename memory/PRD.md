# Cultural Roots Care - Product Requirements Document

**Last Updated:** December 11, 2024

---

## Original Problem Statement
Build a website to sell organic handmade hair growth oils and gain millions of customers. The products are specifically for natural hair - locs, kinky hair, curly, and coily hair.

**Brand Name:** Cultural Roots Care

---

## User Personas

### Primary Persona: Natural Hair Enthusiast
- **Demographics:** Women aged 25-45 with natural hair (locs, kinky, curly, coily textures)
- **Goals:** Find effective, organic products for hair growth and health
- **Pain Points:** Difficulty finding products specifically made for textured hair
- **Motivation:** Natural ingredients, authentic representation, proven results

### Secondary Persona: New Natural Hair Journey
- **Demographics:** Women beginning their natural hair journey
- **Goals:** Learn about hair care and find trusted products
- **Pain Points:** Overwhelmed by product choices, seeking guidance
- **Motivation:** Community support, educational content, safe ingredients

---

## Architecture

### Tech Stack
- **Frontend:** React 19, TailwindCSS, shadcn/ui components
- **Backend:** FastAPI (Python)
- **Database:** MongoDB
- **Deployment:** Emergent platform with supervisor

### Design System
Following db brand design guidelines:
- Color palette: Warm earth tones with accent colors (#61525a, #b4dc19, #ff8c19)
- Typography: Dbsharpgroteskvariable Vf font family
- Layout: Responsive grid system with mobile-first approach
- Components: shadcn/ui for consistent, accessible UI elements

---

## Core Requirements (Static)

### Functional Requirements
1. **Product Showcase**: Display hair growth oils with images, descriptions, benefits, and pricing
2. **Lead Collection**: Contact form and WhatsApp integration for orders
3. **Social Proof**: Testimonials from real customers with natural hair
4. **Educational Content**: Benefits and ingredients transparency
5. **Mobile Responsive**: Fully functional on all device sizes
6. **Navigation**: Smooth scrolling between sections

### Non-Functional Requirements
1. **Performance**: Fast page load times with optimized images
2. **Accessibility**: WCAG compliant with proper contrast and semantics
3. **SEO**: Proper meta tags and semantic HTML structure
4. **User Experience**: Intuitive navigation and clear CTAs

---

## What's Been Implemented (December 11, 2024)

### Phase 1: Frontend Landing Page ✅
**Components Created:**
- Header with navigation (desktop & mobile responsive)
- Hero section with CTA buttons
- Benefits section (4 key benefits)
- Products section (3 product cards with pricing)
- Ingredients section (4 organic ingredients showcase)
- Testimonials section (3 customer reviews)
- Contact form with WhatsApp integration
- Footer with social links and site map

**Features:**
- Smooth scroll navigation
- WhatsApp order integration (mock - opens WhatsApp with pre-filled message)
- Contact form submission (mock - displays success toast)
- Fully responsive design (mobile, tablet, desktop)
- Authentic imagery representing natural hair textures
- Toast notifications using Sonner

**Mock Data:**
- 3 products with descriptions, benefits, and pricing
- 3 testimonials with customer photos and hair types
- 4 ingredient cards with benefits
- All business logic uses mock.js file for easy backend integration

---

## Prioritized Backlog

### P0 - Critical (Next Phase)
- [ ] Backend API development
  - [ ] Product management endpoints (GET /api/products)
  - [ ] Contact form submission endpoint (POST /api/contact)
  - [ ] Order tracking system
- [ ] Database schema design
  - [ ] Products collection
  - [ ] Orders collection
  - [ ] Contacts/Leads collection
- [ ] Email notification system for new orders
- [ ] Admin dashboard for managing products and orders

### P1 - High Priority
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Shopping cart functionality
- [ ] Order confirmation emails
- [ ] Product inventory management
- [ ] Customer accounts and order history
- [ ] Blog section for hair care tips
- [ ] Before/After photo gallery
- [ ] Newsletter subscription

### P2 - Nice to Have
- [ ] Product reviews and ratings system
- [ ] Live chat support
- [ ] Loyalty/rewards program
- [ ] Subscription service for recurring orders
- [ ] Social media integration (Instagram feed)
- [ ] Multilingual support
- [ ] Gift card system
- [ ] Referral program

---

## Next Tasks
1. Get user feedback on frontend design and functionality
2. Prepare for backend development phase
3. Design database schema and API contracts
4. Set up email service (SendGrid/SMTP)
5. Implement payment gateway integration
6. Add analytics tracking (Google Analytics)
