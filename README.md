# Beauty Business Website

A responsive, multi-page beauty-business website presenting henna artistry, bridal packages, salon care, beauty products, training classes, events, and contact options in a polished, mobile-friendly experience.

The project is built with plain HTML, CSS, and JavaScript, so it can be hosted as a static website without a build step or server-side application.

## View the Website

[Visit the live website](https://omarhassan9218.github.io/Beauty-Business-Website/)

## Highlights

- Responsive homepage with a rotating hero carousel and mobile navigation.
- Service information for henna designs, bridal packages, salon services, henna classes, skincare, perfumes, and accessories.
- Featured products with detail modals and a browser-based shopping cart.
- Booking and contact calls to action, including WhatsApp and telephone links.
- Image galleries, client testimonials, events, pricing, FAQs, and a privacy notice.
- Light/dark theme toggle and scroll-to-top control.
- Animated counters, reveal effects, typed call-to-action copy, and carousels.
- Accessibility-minded details such as alt text, semantic sections, a skip link, and labelled controls.

## Homepage Features

| Area         | Included functionality                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Navigation   | Responsive menu, skip-to-content link, page navigation, floating cart shortcut, and scroll-to-top button.                |
| Appearance   | Theme toggle, custom typography, responsive layouts, local icon fonts, and animation effects.                            |
| Hero         | Multi-slide hero carousel with previous/next controls, dot navigation, and deferred background-image loading.            |
| Services     | Service cards, introductory pricing, booking calls to action, and links to the detailed services page.                   |
| Products     | Featured product cards, product-detail modal, add-to-cart controls, and a cart-item counter.                             |
| Social proof | Image gallery, animated experience counters, client testimonials, and testimonial carousel controls.                     |
| Engagement   | Rotating call-to-action text, FAQ accordions, booking form, phone and WhatsApp links, newsletter field, and event cards. |

## Pages

| Page                   | Purpose                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `index.html`           | Homepage with the primary service, product, booking, gallery, event, and testimonial content. |
| `about page.html`      | Business story, mission, team, and client-focused information.                                |
| `services page.html`   | Full service offering and booking pathways.                                                   |
| `products page.html`   | Beauty product catalogue.                                                                     |
| `cart.html`            | Shopping-cart view for products added in the browser.                                         |
| `checkout.html`        | Checkout interface.                                                                           |
| `eventpage3.html`      | Event information.                                                                            |
| `gallery page.html`    | Henna and beauty work gallery.                                                                |
| `contact us page.html` | Contact and booking form.                                                                     |

The root also contains several component and prototype HTML files, such as `Services section.html`, `Footer2.html`, and `Product section advanced.html`. These are useful as reusable design references but are not required to open the main site.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- [Font Awesome](https://fontawesome.com/) icons, included locally
- [Animate.css](https://animate.style/) and WOW.js for scroll animations, included locally
- Typed.js for rotating call-to-action text, included locally
- Google Fonts: Playfair Display and Poppins

## Project Structure

```text
.
|-- index.html                 # Main entry point
|-- about page.html            # About page
|-- services page.html         # Services page
|-- products page.html         # Product catalogue
|-- cart.html                  # Cart page
|-- checkout.html              # Checkout page
|-- contact us page.html       # Contact and booking page
|-- eventpage3.html            # Events page
|-- gallery page.html          # Gallery page
|-- Css/
|   |-- Styles.css             # Primary site styling
|   `-- main.css               # Additional shared styles
|-- Js/
|   |-- Script.js              # Shared interactions
|   |-- Carousel.js            # Hero carousel behavior
|   `-- Counter.js             # Animated counters
|-- Library/
|   |-- css/                   # Local third-party styles
|   |-- js/                    # Local third-party scripts
|   `-- webfonts/              # Icon font files
|-- Resources/
|   `-- Images/                # Brand, service, product, and gallery images
`-- partials/                  # Reusable header and footer markup
```

## Run Locally

No dependency installation is needed.

1. Clone or download the repository.
2. Open `index.html` in a modern browser.

For the closest experience to production, serve the folder locally. From PowerShell, run:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/` in your browser. Press `Ctrl+C` in the terminal to stop the server.

## Cart Behavior

The product cart is a front-end demonstration. Items and quantities are stored in the visitor's browser using `localStorage`.

- Cart contents remain available in the same browser until cleared.
- The checkout flow does not connect to payment processing or a database.
- Each browser and device has its own separate cart.

To connect this site to real ordering, payments, inventory, or booking records, integrate a backend or a suitable commerce/booking service.

## Customization

Before publishing, review the business-specific content in the HTML files, especially:

- Contact number, WhatsApp URL, email address, operating hours, and other business details.
- Social media links in the footer, which are currently placeholder links.
- Service descriptions, prices, available products, testimonials, and event dates.
- Brand logo and images in `Resources/Images/`.
- Product data attributes in the product cards: `data-id`, `data-title`, `data-description`, `data-price`, and `data-image`.

Shared visual styles live primarily in `Css/Styles.css` and `Css/main.css`. Homepage-specific interactions are also defined directly in `index.html`, while reusable scripts are in the `Js/` directory.

## Deployment

Because this is a static site, it can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any standard web host.

### GitHub Pages

1. Create a new GitHub repository and upload this project, keeping `index.html` at the repository root.
2. In the repository, open **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the branch containing the website, usually `main`, and the `/(root)` folder.
5. Save the settings and wait for GitHub Pages to publish the site.

GitHub will provide the public website URL on the Pages settings screen. All asset paths in the site are relative, so they are suitable for a repository-root GitHub Pages deployment.

## Browser Support

The site is intended for current versions of Chrome, Edge, Firefox, Safari, and mobile browsers. JavaScript is required for interactive features such as the cart, theme switcher, carousels, FAQ accordions, and animations.

## Credits

The project uses local copies of Font Awesome, Animate.css, WOW.js, and Typed.js. Image filenames indicate that many visual assets originate from Unsplash or Pexels; verify the licence and attribution requirements for every image before commercial publication.

## Developer

- **Name:** Omar
- **Email:** [hassanomar9218@gmail.com](mailto:hassanomar9218@gmail.com)
