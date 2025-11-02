# 🚀 Quick Start Guide - 7Sports Website

## Getting Started in 3 Steps

### 1. Open the Website
Simply open `index.html` in your web browser to view the landing page.

**Recommended browsers:**
- Google Chrome
- Firefox
- Safari
- Edge

### 2. Navigate the Site
Use the top navigation menu to explore all pages:
- **Home** - Landing page with quick-find tool
- **Programs** - View all sports programs and services
- **Find My Program** - Filter and search for programs
- **Locations** - Browse by region
- **About Us** - Meet the team
- **FAQ** - Get answers to common questions

### 3. Test Interactive Features
Try these interactions:
- ✨ Use the Quick-Find bar on homepage
- 📱 Resize window to see mobile menu
- 🔍 Search FAQ page
- 🗺️ Click map pins on Find My Program
- 📋 Expand accordions on Programs page
- 🏷️ Switch region tabs on Locations page

---

## 📱 Mobile Testing

1. Open Chrome DevTools (F12)
2. Click the device icon (Ctrl+Shift+M)
3. Select different devices to test responsive design

---

## 🎨 Design Highlights

### Color Scheme
- **Primary Red:** `#E53935` - CTAs and highlights
- **Off-white:** `#FCFCFC` - Background
- **Deep Charcoal:** `#202020` - Text

### Key Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Interactive filters and search
- ✅ Accessibility-friendly
- ✅ Clean, minimal design

---

## 🔧 Customization Tips

### Change Colors
Edit `css/styles.css` at the top where CSS variables are defined:

```css
:root {
    --primary-red: #E53935;    /* Change this */
    --accent-blue: #2979FF;    /* And this */
}
```

### Update Content
Edit the HTML files directly. Each section is clearly commented.

### Add Real Images
Replace SVG placeholders with actual images:

```html
<!-- Replace this: -->
<div class="image-placeholder">
    <svg>...</svg>
</div>

<!-- With this: -->
<img src="path/to/image.jpg" alt="Description">
```

---

## 📋 Page Overview

| Page | Purpose | Key Features |
|------|---------|--------------|
| `index.html` | Landing page | Quick-find, testimonials, service cards |
| `programs.html` | Program listings | Accordions, age groups, services |
| `find-program.html` | Program search | Filters, map, results grid |
| `locations.html` | City browser | Region tabs, location cards |
| `about.html` | Team info | Founders, coaches, video |
| `faq.html` | Help center | Search, categorized Q&A |

---

## 💡 Pro Tips

1. **Test on actual devices** - Emulators are good, but real devices are better
2. **Use the floating help button** - Available on every page
3. **Try the quick-find** - It redirects with URL parameters
4. **Explore hover effects** - Many elements have subtle interactions
5. **Test keyboard navigation** - Press Tab to navigate

---

## 🌐 Going Live

### Option 1: Simple Hosting
Upload all files to any web host via FTP.

### Option 2: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Select main branch
4. Your site will be live at `username.github.io/repo-name`

### Option 3: Netlify/Vercel
1. Drag and drop the folder
2. Instant deployment
3. Get a free domain

---

## 🐛 Troubleshooting

### Styles not loading?
Make sure the file paths are correct:
- CSS: `css/styles.css`
- JS: `js/main.js`

### JavaScript not working?
- Check browser console for errors (F12)
- Ensure `main.js` is loading properly
- Clear browser cache

### Mobile menu not appearing?
- Check viewport meta tag in HTML
- Test in actual mobile browser

---

## 📞 Need Help?

This is a mockup with demo functionality. For production:
- Connect to a real database
- Integrate payment system
- Add user authentication
- Set up email notifications
- Connect booking/registration system

---

## ✨ Next Steps

1. **Add Real Content** - Replace placeholder text and images
2. **Integrate Backend** - Connect to CMS or database
3. **SEO Optimization** - Add meta tags, schema markup
4. **Analytics** - Install Google Analytics
5. **Testing** - Cross-browser and device testing
6. **Performance** - Optimize images, minify CSS/JS
7. **Launch** - Deploy to production!

---

**Enjoy exploring the 7Sports website mockup!** 🎉

Questions? Review the main `README.md` for detailed documentation.


