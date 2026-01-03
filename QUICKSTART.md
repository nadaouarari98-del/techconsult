# Quick Start Guide - TechConsult Website

Get your website up and running in minutes!

## Instant Preview (Local)

1. **Open the website**
   - Double-click `index.html` to open in your browser
   - That's it! The site is fully functional locally

2. **Test on mobile**
   - Right-click → Inspect → Toggle device toolbar (Chrome/Firefox)
   - Or resize your browser window

## Customization Checklist

### Step 1: Update Contact Information
Edit `index.html` and find the contact section (around line 450):

```html
<!-- Update these -->
<div class="contact-value">123 Business Avenue, NY 10001</div>
<div class="contact-value">+1 (555) 0123-4567</div>
<div class="contact-value">hello@techconsult.com</div>
```

### Step 2: Update Company Details
In `index.html`, update the JSON-LD structured data (around line 40):

```json
{
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Your Company Name",
    "telephone": "+1-YOUR-NUMBER",
    "address": {
        "streetAddress": "Your Street",
        "addressLocality": "Your City",
        ...
    }
}
```

### Step 3: Customize Colors
Edit `styles.css` (lines 7-15):

```css
:root {
    --color-primary: #4F46E5;      /* Your brand color */
    --color-secondary: #10B981;     /* Accent color */
    --color-accent: #F59E0B;        /* Highlight */
}
```

### Step 4: Update Services
In `index.html`, modify the services section (around line 120):
- Change service titles
- Update descriptions
- Modify features lists

### Step 5: Update Pricing
In `index.html`, pricing section (around line 330):
- Change pricing amounts
- Update feature lists
- Modify tier names

### Step 6: Replace Statistics
Update real statistics in two places:

1. **Hero stats** (line 95):
```html
<div class="stat-number" data-target="250">0</div>  <!-- Change 250 -->
```

2. **Results stats** (line 280):
```html
<span class="result-number counter" data-target="150">0</span>  <!-- Change 150 -->
```

### Step 7: Add Your Testimonials
Replace fake testimonials (around line 310):
```html
<div class="testimonial-content">
    "Your client testimonial here..."
</div>
<div class="author-name">Client Name</div>
<div class="author-title">Position, Company</div>
```

## Deploy to Web

### Option 1: Traditional Hosting (cPanel, FTP)

1. **Upload files**:
   - Connect via FTP/FileZilla
   - Upload all files to `public_html` or `www` folder
   - Maintain folder structure

2. **Update URLs**:
   - In `sitemap.xml`: Replace `https://techconsult.com` with your domain
   - In `robots.txt`: Update sitemap URL
   - In `index.html`: Update Open Graph URLs

3. **Configure HTTPS**:
   - Install SSL certificate (Let's Encrypt is free)
   - Uncomment HTTPS redirect in `.htaccess` (lines 55-59)

### Option 2: Netlify (Free, Easiest)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Done! Auto HTTPS included

### Option 3: GitHub Pages (Free)

1. Create GitHub repository
2. Upload files
3. Go to Settings → Pages
4. Select branch and deploy

### Option 4: Vercel (Free)

1. Go to [vercel.com](https://vercel.com)
2. Import from Git or drag-drop
3. Deploy instantly

## Optional Enhancements

### Add Google Analytics

Add before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Connect Contact Form

Replace the form submission in `script.js` (line 190) with:

```javascript
// Using Formspree (free)
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
```

Or use:
- **EmailJS**: No backend needed
- **Netlify Forms**: If hosted on Netlify
- **Custom API**: Your own backend

### Add Favicon

1. Create icons using [favicon.io](https://favicon.io)
2. Add to `<head>`:

```html
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
```

## Testing Checklist

- [ ] All links work
- [ ] Contact form submits
- [ ] Mobile responsive (test on phone)
- [ ] All animations work
- [ ] Pricing toggle works
- [ ] Statistics counter animates
- [ ] Smooth scroll navigation works
- [ ] Page loads fast (< 3 seconds)

## SEO Setup

### 1. Submit to Google
- Go to [Google Search Console](https://search.google.com/search-console)
- Add your property
- Submit sitemap: `https://yourdomain.com/sitemap.xml`

### 2. Meta Tags
Already included! Just update your domain in:
- Open Graph tags
- Twitter Card tags
- Canonical URLs

### 3. Performance
Test your site:
- [PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com)
- Target: 90+ score

## Common Issues

### Images not loading?
- Check file paths are correct
- Use relative paths: `./images/photo.jpg`
- Ensure images uploaded to server

### Styles not applying?
- Clear browser cache (Ctrl+F5)
- Check `styles.css` is in same folder
- Verify no typos in file names

### Form not working?
- Check JavaScript console (F12) for errors
- Integrate with backend service
- Update form action URL

### Mobile menu not opening?
- Clear cache and reload
- Check `script.js` is loaded
- Ensure no JavaScript errors

## Need Help?

1. **Check the console**: Press F12 → Console tab
2. **Validate HTML**: [W3C Validator](https://validator.w3.org)
3. **Test responsiveness**: Browser DevTools
4. **Read README.md**: Full documentation

## Performance Tips

- Compress images before uploading ([TinyPNG](https://tinypng.com))
- Enable server caching (`.htaccess` included)
- Use CDN for faster global delivery
- Minimize custom modifications
- Test on real devices

## Security

- Always use HTTPS in production
- Keep form validation server-side
- Don't expose sensitive info in code
- Update contact form to prevent spam
- Use environment variables for API keys

---

**You're all set! Your professional website is ready to go live.**

Need more customization? Check `README.md` for detailed documentation.
