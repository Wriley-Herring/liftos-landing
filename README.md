# LiftOS Landing Page

A conversion-optimized waitlist landing page for LiftOS, a speed-first strength training tracker built for gym reality.

## 🚀 Quick Start (GitHub Pages Setup)

### 1. Enable GitHub Pages
1. Go to your repo → Settings → Pages
2. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **`claude/liftOS-waitlist-landing-QKM0r`** (or your main branch)
   - Folder: **`/ (root)`**
3. Click **Save**
4. Wait ~2 minutes for deployment
5. Your page will be live at: `https://<username>.github.io/<repo-name>/`

### 2. Configure Form Submission

**Option A: Google Forms (Default, Recommended)**

1. Create a Google Form at https://forms.google.com
2. Add these fields (in order):
   - Email (Short answer, required)
   - What do you use now? (Dropdown)
   - Training style (Dropdown)
   - Biggest frustration (Paragraph, optional)
3. Click the **Send** button → **Link** tab
4. Copy the form URL (looks like: `https://docs.google.com/forms/d/e/FORM_ID/viewform`)
5. In `script.js`, replace `YOUR_GOOGLE_FORM_ID` with your actual form ID
6. Map form entry IDs:
   - Click "Preview" on your Google Form
   - Right-click the email field → Inspect
   - Find `name="entry.XXXXXXXX"` for each field
   - Update the entry IDs in `script.js` (search for `entry.`)

**Option B: Formspree (Alternative)**

1. Sign up at https://formspree.io
2. Create a new form
3. Copy your form endpoint (looks like: `https://formspree.io/f/YOUR_FORM_ID`)
4. In `script.js`:
   - Comment out the Google Forms section
   - Uncomment the Formspree section
   - Replace `YOUR_FORMSPREE_ID` with your actual ID

**Option C: Mailchimp (Alternative)**

1. Create an embedded form in Mailchimp
2. Copy the form action URL
3. In `script.js`:
   - Comment out the Google Forms section
   - Uncomment the Mailchimp section
   - Add your Mailchimp form action URL

### 3. Configure Analytics (Optional)

To enable Plausible Analytics:

1. Sign up at https://plausible.io
2. Add your domain
3. In `index.html`, uncomment the Plausible script tag (search for `PLAUSIBLE`)
4. Replace `yourdomain.com` with your actual domain

Or leave commented out for zero tracking.

### 4. Customize Content

Edit these in `index.html`:

- **Product name**: Search for "LiftOS" to find all instances
- **Contact email**: Search for `hello@setfast.app`
- **Social links**: Update Twitter/X placeholder URLs
- **Copy tweaks**: All copy is inline with `<!-- EDIT -->` comments marking key areas

## 🎨 Design Features

- ✅ Mobile-first, responsive design
- ✅ Dark mode support (automatic based on user preference)
- ✅ Accessible (semantic HTML, ARIA labels, keyboard navigation)
- ✅ Reduced motion support for animations
- ✅ No external dependencies (pure HTML/CSS/JS)
- ✅ Fast load time (<50KB total)

## 📋 Launch Readiness Checklist

Before going live:

- [ ] Form submission configured and tested end-to-end
- [ ] Test form on mobile device (iOS + Android if possible)
- [ ] Verify email validation works
- [ ] Test all button states (loading, success, error)
- [ ] Check dark mode on multiple devices
- [ ] Verify all links work (social, mailto)
- [ ] Update meta description and OG tags in `index.html`
- [ ] Add favicon (place `favicon.ico` in root)
- [ ] Test on multiple browsers (Chrome, Safari, Firefox)
- [ ] Verify no console errors
- [ ] Check accessibility with screen reader
- [ ] Analytics configured (if using)
- [ ] Custom domain configured (if using)
- [ ] SSL certificate active (GitHub Pages auto-provides)

## 🔧 Maintenance

### Update Copy
All copy is in `index.html` with inline comments. Search for:
- `<!-- EDIT: Headline -->` for main headline
- `<!-- EDIT: Subhead -->` for supporting text
- FAQ items marked with `<!-- FAQ: -->` comments

### Swap Form Providers
See "Configure Form Submission" above. All form logic is isolated in `script.js` with clear section markers.

### Add Sections
The HTML uses a consistent section structure:
```html
<section class="section-name">
  <div class="container">
    <!-- content -->
  </div>
</section>
```

## 📊 Tracking Events

If Plausible is enabled, these events are tracked:
- `waitlist_submit` - Form submission started
- `waitlist_success` - Email captured successfully
- `waitlist_error` - Form submission failed
- `faq_open` - FAQ item expanded

## 🐛 Troubleshooting

**Form not submitting**
- Check browser console for errors
- Verify form endpoint URL is correct
- Test CORS if using external form service
- Check network tab for failed requests

**Styles broken**
- Verify `styles.css` path is correct
- Check for CSS syntax errors
- Test in incognito mode (clear cache)

**Dark mode not working**
- Test with `prefers-color-scheme` in browser DevTools
- Some browsers require explicit dark mode toggle in settings

## 📞 Support

For issues with this landing page template:
- Open an issue in this repo
- Email: hello@setfast.app (update this)

## 📄 License

MIT (or your preferred license)
