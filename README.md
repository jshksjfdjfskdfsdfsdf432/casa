# Casa Memoria — Heritage Events Venue Website

A responsive, deploy-ready static website for an ancestral house transformed into an events venue.

## Included

- Emotional full-screen homepage hero
- Estate story and restoration positioning
- Venue spaces with detail modals
- Wedding, debut, corporate, family, and photoshoot packages
- Interactive instant quotation estimator
- Filterable gallery with lightbox
- Virtual-tour placeholder
- Interactive sample availability calendar
- Testimonials slider
- Event inspiration and vendor sections
- Nearby attractions and map placeholder
- Expandable FAQs
- Mobile-friendly inquiry form
- Netlify Forms support
- Lightweight venue chatbot
- Responsive navigation and accessibility features
- SEO and social-sharing metadata

## Run locally

Open `index.html` in a browser.

For a better local development experience:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

### Netlify
1. Drag the complete folder into Netlify Drop, or connect it to a Git repository.
2. The inquiry form is already configured for Netlify Forms.
3. Submit one test inquiry after deployment.
4. Configure form notification emails in Netlify.

### GitHub Pages
Upload all files to a repository and enable GitHub Pages. The website will work, but the inquiry form needs a separate form backend.

### Traditional hosting
Upload the contents by FTP to your public web folder.

## Important customization checklist

Search the project for these placeholders:

- `Casa Memoria`
- `The De la Cruz Family`
- `Est. 1928`
- `+63 917 123 4567`
- `hello@casamemoria.ph`
- `Heritage District, Palawan, Philippines`
- Sample prices and capacities
- Facebook, Instagram, Messenger, and WhatsApp links
- Google Maps placeholder
- Virtual-tour placeholder
- Testimonials
- Package inclusions
- Availability logic

## Images

The current website uses remote Unsplash images as design placeholders. Replace them with professional photographs of the actual estate before launch. For best results prepare:

- Hero image: 2200 × 1400 px
- Venue cards: 1200 × 900 px
- Gallery images: at least 1600 px wide
- Mobile-friendly vertical shots
- Evening lighting and drone photographs

Do not present placeholder images as photographs of the real property.

## Availability calendar

The calendar currently generates demonstration statuses. Connect it to a real booking source before accepting reservations. Options include:

- Google Calendar API
- Airtable
- Supabase
- Firebase
- A custom booking database

## Forms

The form works automatically when deployed to Netlify. For another host, connect it to Formspree, Basin, a serverless function, or your own API.

## Recommended launch additions

- Actual property photography and drone film
- Real Google Maps embed
- Facebook Pixel and Google Analytics
- Privacy policy and terms
- Meta Pixel conversion events
- Domain email
- Automated inquiry replies
- Real-time calendar integration
- Payment and reservation workflow
