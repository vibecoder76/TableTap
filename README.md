# TableTap

A demo restaurant menu and ordering website built with plain HTML, CSS and JavaScript. There is no backend, database, login or payment system. Orders are simulated in the browser and are **not** sent to any restaurant. No payment details are collected.

## What's included

- Homepage with hero, popular dishes, opening hours (with an open/closed indicator) and location
- 19 sample dishes in six categories, priced in INR
- Search and category filters
- Cart with quantity controls, remove, clear cart, subtotal, sample tax and total
- Checkout form (name, phone, pickup or delivery) and a simulated confirmation with an order number
- Cart saved in the browser's `localStorage`, so it survives a refresh

## Run locally

Open `index.html` in a browser. No build step or server is needed.

## Customise

All settings are at the top of `app.js`:

- `CONFIG.taxRate` and `CONFIG.taxLabel` change the sample tax (set the rate to `0` to hide it)
- `HOURS` sets the opening hours for each weekday
- `MENU` holds the dishes. Dish pictures are built-in illustrations. To use your own photos, put them in an `images/` folder and add `img: 'images/your-photo.jpg'` to a dish.

The restaurant name, address and phone number in `index.html` are placeholders. Keep the demo notices if the site stays a demonstration.

## Deploy with GitHub Pages

1. Create a new GitHub repository and upload the project files (`index.html`, `styles.css`, `app.js`, `README.md`) to the root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two the site is live at `https://<username>.github.io/<repository>/`.

## Deploy with Netlify

**Drag and drop:** open [app.netlify.com/drop](https://app.netlify.com/drop) and drop the project folder onto the page.

**From GitHub:** in Netlify choose **Add new site → Import an existing project**, select the repository, leave the build command empty and set the publish directory to `/`, then deploy.
