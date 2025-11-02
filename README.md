# 7Sports Website Mockup

## Clear Confidence Design Concept

A modern, clean, and professional website mockup for 7Sports - a family-trusted sports program organization.

---

## 🎯 Design Philosophy

**Essence:** Clarity, trust, and simplicity

**Goal:** Deliver a clean, structured experience where users find what they need in seconds.

**Keywords:** Minimal • Confident • Approachable • Clear • Family-Trusted

---

## 🎨 Design System

### Color Palette
- **Primary Red:** `#E53935` (used sparingly for CTAs and accents)
- **Off-white:** `#FCFCFC` (main background)
- **Soft Gray:** `#F1F1F1` (section backgrounds)
- **Deep Charcoal:** `#202020` (text)
- **Accent Blue:** `#2979FF` (links and secondary elements)

### Typography
- **Font Family:** Inter (Google Fonts)
- **Headings:** Bold (700 weight)
- **Subheadings:** Semi-bold (600 weight)
- **Body Text:** Regular (400 weight)

### Motion & Transitions
- Smooth fades and gentle transitions
- No high-energy or bouncing animations
- Hover states: soft color fills with subtle shadows
- Focus on calm efficiency

---

## 📄 Pages Included

### 1. **Landing Page** (`index.html`)
- Full-width hero section with overlay
- Quick-find bar with dropdowns (Sport, Age Group, Location)
- Service overview cards (Soccer, Dek Hockey, Multi-Sport, Camps)
- About preview section
- Testimonial carousel
- Footer CTA

### 2. **Programs Page** (`programs.html`)
- Two-column layout
- Left: Sports programs with age-group accordions
  - Soccer (Ages 2-4, 4-6, 7-12)
  - Dek Hockey (Ages 4-6, 7-12)
  - Multi-Sport (Ages 2-4, 4-6, 7-12)
- Right: Additional services (Camps, After-School, Daycare)
- Clean, breathable whitespace

### 3. **Find My Program** (`find-program.html`)
- Sticky filter bar (Sport, Age Group, Distance)
- Interactive map view with location pins
- Results grid with program cards
- Real-time filtering functionality
- "Use My Location" button

### 4. **Locations Page** (`locations.html`)
- Region tabs (West Island, Laval, South Shore, Montreal)
- City cards with program offerings
- Hover animations (light zoom)
- CTA for requesting new locations

### 5. **About Us Page** (`about.html`)
- Hero story section with overlay
- Founder profiles with quotes
- Coach grid with hover effects
- Video feature section
- "Join the Family" CTA

### 6. **FAQ Page** (`faq.html`)
- Search bar with live filtering
- Categorized accordion sections:
  - Payment & Registration
  - Schedule & Attendance
  - Equipment & What to Bring
  - Safety & Policies
  - Contact & Support
- "Still Need Help" contact options

---

## 🚀 Features

### Interactive Elements
- ✅ Mobile-responsive navigation with hamburger menu
- ✅ Testimonial carousel with auto-rotation
- ✅ Accordion components for FAQs and age groups
- ✅ Live search and filtering
- ✅ Region/tab switching
- ✅ Floating help button with modal
- ✅ Smooth scroll animations
- ✅ Interactive map pins
- ✅ Language toggle (EN/FR)

### Accessibility
- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Clear focus states
- High contrast text

### Performance
- Lightweight CSS with CSS variables
- Optimized animations
- Lazy loading support
- Debounced scroll events
- Efficient DOM manipulation

---

## 📁 Project Structure

```
7sportsMockUp-2/
├── index.html              # Landing page
├── programs.html           # Programs/Sports page
├── find-program.html       # Find My Program page
├── locations.html          # Locations page
├── about.html              # About Us page
├── faq.html                # FAQ page
├── css/
│   └── styles.css          # Complete design system
├── js/
│   └── main.js             # All interactivity
└── README.md               # This file
```

---

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, and Variables
- **Vanilla JavaScript** - No frameworks, pure JS for maximum performance
- **Google Fonts (Inter)** - Clean, modern typography
- **SVG Icons** - Scalable, crisp iconography

---

## 📱 Responsive Breakpoints

- **Desktop:** 1024px and above
- **Tablet:** 768px - 1023px
- **Mobile:** 480px - 767px
- **Small Mobile:** Below 480px

All pages are fully responsive with mobile-first considerations.

---

## 🎨 Key Design Patterns

### Buttons
- **Primary:** Red background, white text, hover lift effect
- **Outline:** Transparent with border, fill on hover
- **Text:** Minimal styling, color change on hover

### Cards
- White background, subtle shadow
- Border radius: 8-12px
- Hover: Lift effect with increased shadow

### Forms
- Clean inputs with 2px borders
- Focus state: Red border
- Clear visual hierarchy

### Sections
- Alternating white and soft gray backgrounds
- Consistent vertical padding (4rem)
- Maximum content width: 1200px

---

## 🔧 How to Use

1. **Open any HTML file** in a modern web browser
2. **Navigate** using the top navigation menu
3. **Interact** with filters, accordions, and other elements
4. **Test responsive design** by resizing the browser window

### For Development
```bash
# Serve locally (optional)
python -m http.server 8000
# or
npx serve
```

Then visit `http://localhost:8000`

---

## ✨ Interactive Features Guide

### Landing Page
- Use the quick-find dropdowns and click "Find My Program"
- Click testimonial dots to navigate reviews
- Hover over service cards to see lift effect

### Programs Page
- Click "View Age Groups" to expand accordions
- Click "Find Nearby" to search for specific programs

### Find My Program
- Use filters to narrow down results
- Click "Use My Location" for proximity-based results
- Click map pins to see location details
- Click "Register Now" on any program card

### Locations Page
- Switch between region tabs
- Hover over city cards for zoom effect
- Click "View Programs" to filter by location

### FAQ Page
- Type in search bar to filter questions
- Click questions to expand answers
- Contact options at bottom

---

## 🎯 Design Goals Achieved

✅ **Clarity** - Clean layout with strong visual hierarchy  
✅ **Trust** - Professional design with testimonials and team profiles  
✅ **Simplicity** - Minimal interface, easy navigation  
✅ **Efficiency** - Quick-find tools, filters, and search  
✅ **Accessibility** - Semantic HTML, keyboard navigation, clear focus states  
✅ **Responsiveness** - Mobile-first design, works on all devices  
✅ **Professionalism** - Polished animations and transitions  
✅ **User-Centric** - Clear CTAs, helpful information architecture  

---

## 📝 Notes

### Placeholder Content
- Images use SVG placeholders (replace with actual photos)
- Map uses visual mockup (integrate Google Maps API for production)
- Video section uses placeholder (embed actual video)
- Registration links are demos (integrate with booking system)

### Future Enhancements
- Connect to backend/CMS
- Integrate payment processing
- Add user authentication/accounts
- Real-time availability updates
- Email notifications
- Multi-language support (framework ready with toggle)
- Analytics integration
- SEO optimization

---

## 🤝 Credits

**Design Concept:** 7Sports Clear Confidence  
**Implementation:** Custom HTML/CSS/JavaScript  
**Typography:** Inter by Rasmus Andersson  
**Icons:** Custom SVG icons  

---

## 📄 License

This is a mockup/prototype for presentation purposes.

---

**Built with care for families who trust 7Sports to guide their children.** ⚽🏒⭐


