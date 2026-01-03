# Customization Guide

This guide shows you how to customize common elements of your TechConsult website.

## Table of Contents
1. [Colors & Branding](#colors--branding)
2. [Typography](#typography)
3. [Content Changes](#content-changes)
4. [Adding New Sections](#adding-new-sections)
5. [Animation Settings](#animation-settings)
6. [Form Integration](#form-integration)
7. [Advanced Customizations](#advanced-customizations)

---

## Colors & Branding

### Change Primary Brand Color

**File**: `styles.css` (Lines 7-15)

```css
:root {
    /* Change these hex values */
    --color-primary: #4F46E5;        /* Main brand color */
    --color-primary-dark: #4338CA;   /* Darker shade (for hover) */
    --color-primary-light: #6366F1;  /* Lighter shade */
    --color-secondary: #10B981;      /* Accent color */
    --color-accent: #F59E0B;         /* Highlight color */
}
```

**Quick tip**: Use [coolors.co](https://coolors.co) to generate color palettes.

### Update Logo

Replace the diamond symbol (◆) with your logo:

**File**: `index.html`

```html
<!-- Current -->
<span class="logo-icon">◆</span>

<!-- Option 1: Image logo -->
<img src="images/logo.png" alt="Company Logo" class="logo-icon">

<!-- Option 2: Text logo -->
<span class="logo-icon">YC</span>  <!-- Your initials -->

<!-- Option 3: SVG logo -->
<svg class="logo-icon" width="32" height="32">
    <!-- Your SVG code -->
</svg>
```

Then update CSS if needed:

**File**: `styles.css`

```css
.logo-icon {
    /* For image logos */
    width: 40px;
    height: 40px;
    object-fit: contain;
}
```

---

## Typography

### Change Font Family

**File**: `index.html` (Line 29)

```html
<!-- Current: Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<!-- Example: Poppins -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<!-- Example: Montserrat -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

**File**: `styles.css` (Line 23)

```css
:root {
    --font-primary: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Adjust Font Sizes

**File**: `styles.css` (Lines 25-35)

```css
:root {
    --font-size-base: 1rem;      /* Base text (16px) */
    --font-size-lg: 1.125rem;    /* Slightly larger (18px) */
    --font-size-xl: 1.25rem;     /* Extra large (20px) */
    --font-size-2xl: 1.5rem;     /* 2X large (24px) */
    --font-size-3xl: 1.875rem;   /* 3X large (30px) */
    --font-size-4xl: 2.25rem;    /* 4X large (36px) */
    --font-size-5xl: 3rem;       /* Hero titles (48px) */
}
```

---

## Content Changes

### Update Hero Section

**File**: `index.html` (Lines 75-85)

```html
<h1 class="hero-title fade-in-up">
    Your Main Headline
    <span class="gradient-text">Key Phrase</span>
</h1>
<p class="hero-description fade-in-up delay-1">
    Your compelling subheadline explaining your value proposition.
</p>
```

### Add/Remove Services

**File**: `index.html` (Around line 120)

To add a service, copy this block:

```html
<div class="service-card animate-on-scroll">
    <div class="service-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <!-- Your SVG icon code -->
        </svg>
    </div>
    <h3 class="service-title">Service Name</h3>
    <p class="service-description">
        Service description here...
    </p>
    <ul class="service-features">
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
    </ul>
</div>
```

**Free SVG Icons**:
- [Heroicons](https://heroicons.com)
- [Feather Icons](https://feathericons.com)
- [Iconoir](https://iconoir.com)

### Modify Pricing Plans

**File**: `index.html` (Around line 340)

```html
<div class="pricing-card">
    <div class="pricing-header">
        <h3 class="pricing-title">Plan Name</h3>
        <p class="pricing-description">Plan subtitle</p>
    </div>
    <div class="pricing-price">
        <span class="currency">$</span>
        <span class="amount monthly-price">2500</span>
        <span class="amount annual-price" style="display: none;">2000</span>
        <span class="period">/month</span>
    </div>
    <ul class="pricing-features">
        <li>Feature 1</li>
        <li>Feature 2</li>
        <!-- Add more features -->
    </ul>
    <a href="#contact" class="btn btn-outline">Get Started</a>
</div>
```

To mark as featured:

```html
<div class="pricing-card featured">
    <div class="popular-badge">Most Popular</div>
    <!-- Rest of card -->
</div>
```

### Change Contact Information

**File**: `index.html` (Around line 450)

```html
<div class="contact-value">Your Address Here</div>
<div class="contact-value">+1 (XXX) XXX-XXXX</div>
<div class="contact-value">your@email.com</div>
```

---

## Adding New Sections

### Add a New Section

Insert between existing sections:

```html
<!-- New Team Section -->
<section class="team" id="team">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title animate-on-scroll">Our Team</h2>
            <p class="section-description animate-on-scroll">
                Meet the experts behind your success
            </p>
        </div>

        <div class="team-grid">
            <!-- Team member cards -->
            <div class="team-card animate-on-scroll">
                <img src="images/team/member1.jpg" alt="Team Member">
                <h3>John Doe</h3>
                <p>CEO & Founder</p>
            </div>
            <!-- Add more team members -->
        </div>
    </div>
</section>
```

Add corresponding CSS in `styles.css`:

```css
.team {
    background-color: var(--color-bg-secondary);
}

.team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-xl);
}

.team-card {
    background: white;
    padding: var(--spacing-xl);
    border-radius: var(--border-radius-xl);
    text-align: center;
}
```

Update navigation in `index.html`:

```html
<a href="#team" class="nav-link">Team</a>
```

---

## Animation Settings

### Adjust Animation Speed

**File**: `styles.css`

```css
:root {
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Disable Animations

**File**: `styles.css` - Add at the end:

```css
/* Disable all animations */
* {
    animation: none !important;
    transition: none !important;
}
```

Or for reduced motion preference:

```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

### Change Scroll Animation Trigger Point

**File**: `script.js` (Line 165)

```javascript
const observerOptions = {
    threshold: 0.15,  // Change this (0-1, where 0.15 = 15% visible)
    rootMargin: '0px 0px -50px 0px'  // Adjust offset
};
```

---

## Form Integration

### Option 1: Formspree (Easiest)

1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint

**File**: `script.js` (Replace lines 190-220)

```javascript
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);

    try {
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        } else {
            showNotification('Failed to send message', 'error');
        }
    } catch (error) {
        showNotification('Error sending message', 'error');
    }
});
```

### Option 2: EmailJS

1. Sign up at [emailjs.com](https://emailjs.com)
2. Create email template
3. Add this before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script>
    emailjs.init('YOUR_PUBLIC_KEY');
</script>
```

**File**: `script.js`

```javascript
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
        .then(() => {
            showNotification('Message sent!', 'success');
            contactForm.reset();
        }, (error) => {
            showNotification('Failed to send', 'error');
        });
});
```

### Option 3: Netlify Forms

If hosting on Netlify, just add this to the form tag:

**File**: `index.html`

```html
<form class="contact-form" id="contactForm" name="contact" method="POST" data-netlify="true">
    <input type="hidden" name="form-name" value="contact">
    <!-- Rest of form -->
</form>
```

---

## Advanced Customizations

### Add Gradient Backgrounds

**File**: `styles.css`

```css
.hero {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Mesh gradient */
.section {
    background:
        radial-gradient(circle at 20% 50%, rgba(79, 70, 229, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%);
}
```

### Add Parallax Scrolling

**File**: `script.js` - Add this:

```javascript
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');

    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
```

**File**: `index.html` - Add class:

```html
<div class="parallax" data-speed="0.3">
    <!-- Content -->
</div>
```

### Add Video Background

**File**: `index.html` - In hero section:

```html
<section class="hero">
    <video autoplay muted loop class="hero-video">
        <source src="videos/background.mp4" type="video/mp4">
    </video>
    <!-- Rest of hero content -->
</section>
```

**File**: `styles.css`

```css
.hero-video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.3;
    z-index: 0;
}
```

### Add Typing Animation

**File**: `index.html` - Add before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
<script>
    new Typed('.gradient-text', {
        strings: ['Strategic Excellence', 'Digital Innovation', 'Business Growth'],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true
    });
</script>
```

### Dark Mode Toggle

**File**: `styles.css` - Add:

```css
[data-theme="dark"] {
    --color-bg-primary: #111827;
    --color-bg-secondary: #1F2937;
    --color-text-primary: #F9FAFB;
    --color-text-secondary: #D1D5DB;
}
```

**File**: `script.js` - Add:

```javascript
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});
```

---

## Common Issues & Solutions

### Issue: Animations not working
**Solution**: Check browser console (F12) for errors. Ensure `script.js` is loaded.

### Issue: Pricing toggle not switching
**Solution**: Verify pricing structure in HTML matches the JavaScript selectors.

### Issue: Mobile menu not opening
**Solution**: Clear browser cache, check for JavaScript errors.

### Issue: Form not submitting
**Solution**: Check if you've configured a backend service (Formspree, EmailJS, etc.)

### Issue: Statistics not counting up
**Solution**: Ensure `data-target` attributes are set and page is scrolled to trigger Intersection Observer.

---

## Tips for Best Results

1. **Test after each change**: Don't make multiple changes at once
2. **Keep backups**: Save working versions before major changes
3. **Use browser DevTools**: Inspect elements to see applied styles
4. **Validate code**: Use W3C validators for HTML/CSS
5. **Optimize images**: Always compress before uploading
6. **Mobile first**: Test on mobile after each change
7. **Version control**: Use Git to track changes

---

**Need more help?** Check the README.md or QUICKSTART.md files for additional guidance.
