# Arun Kumar R - Portfolio Website

A modern, responsive portfolio website for Arun Kumar R, showcasing operations leadership experience, skills, and achievements.

## 📁 Project Structure

```
arun-portfolio/
├── index.html           # Main HTML file
├── css/
│   └── styles.css      # All CSS styles
├── js/
│   └── script.js       # All JavaScript functionality
└── assets/             # Images and other assets (future use)
```

## 🚀 Getting Started

### Static site only
1. **Open the Portfolio**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required

### With Formspree backend
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and set the email destination to `aaron.rotvic@gmail.com`
3. Copy your form endpoint URL (e.g., `https://formspree.io/f/abc123def`)
4. In `js/script.js`, replace the placeholder:
   ```javascript
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id';
   ```
   With your actual endpoint URL.
5. Open `index.html` in your browser.

### File Organization

   - **index.html**: Main HTML structure with all semantic markup
   - **css/styles.css**: All styling, animations, and responsive design
   - **js/script.js**: Interactive features - modals, navigation, forms

## ✨ Features

### Navigation
- Fixed sticky navigation bar
- Mobile-responsive hamburger menu
- Active section highlighting
- Smooth scroll behavior

### Sections
1. **Hero** - Introduction and call-to-action
2. **About** - Professional background and highlights
3. **Skills** - 6 core competencies with interactive modals
4. **Experience** - Timeline of career progression
5. **Certifications** - Professional credentials and education
6. **Contact** - Contact information and message form

### Interactive Elements
- **Skill Modal** - Click any skill card to see detailed information
- **Contact Form** - Email-ready form (opens default mail app)
- **Toast Notifications** - Success/error feedback
- **Scroll Animations** - Cards fade in as you scroll
- **Mobile Menu** - Responsive hamburger navigation

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- **900px** - Tablet layout
- **600px** - Mobile layout

## 🎨 Color Scheme

- **Accent Gold**: `#c9a84c` - Primary highlight color
- **Charcoal**: `#1a1a2e` - Primary text
- **Warm White**: `#f5f0e8` - Section backgrounds
- **Slate**: `#4a6fa5` - Secondary accent

## 🛠️ Customization

### Update Contact Information
Edit these values in `index.html`:
- Phone: `+91 80502 41167`
- Email: `Aaron.rotvic@gmail.com`
- LinkedIn: `linkedin.com/in/arun-kumar-r-0b9944156`

### Modify Content
All text content is in `index.html`. Simply edit sections:
- Hero text
- About section
- Experience entries
- Skills and certifications

### Change Colors
In `css/styles.css`, update the CSS variables at the top:
```css
:root {
  --accent-gold: #c9a84c;
  --charcoal: #1a1a2e;
  /* ... other colors ... */
}
```

## 📦 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Functions in Script

- `toggleMenu()` - Toggle mobile hamburger menu
- `scrollTo(id)` - Smooth scroll to section
- `openSkillModal(key)` - Show skill details modal
- `showToast(type, title, sub)` - Display notification
- `sendEmail()` - Handle form submission

## 📄 License

Personal portfolio website - © 2025 Arun Kumar R

---

**Ready to use!** Just open `index.html` in your browser to view the portfolio.
