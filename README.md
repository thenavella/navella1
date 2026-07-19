# Navella Enterprises — GeM Product Catalogue

## Preview locally

Open `index.html` in any current web browser. The catalogue does not need a server or build step.

## Edit products

Open `product-data.js`. Each product is one object in the `products` list. Change these fields:

- `name` — display name
- `category` — must match a category in the `categories` list
- `price` — number only, without the ₹ sign
- `image` — selects the built-in placeholder illustration type
- `specs` — list of product details
- `gemLink` — **replace `GEM_HOME` with the exact GeM product URL before publishing**

To add a product, copy an existing product object, give it a new `id`, and update its values. To add a product category, add it to `categories` and use the same name in relevant product objects.

## Add products through the website

Select **Admin login** in the navigation and enter the configured admin password. Then use **Add a product** to enter the product name, category, price, specification points, illustration style, and exact GeM URL. You can also edit or remove existing products.

Create a category by entering its name beside the category list and selecting **Add**. You can check one or more categories for a single product; it will then appear when visitors browse or filter by any of those categories. For every new product, upload at least one product image and up to five images. The first image is used on the product card; all uploaded images are available in the product detail view. Uploading new images while editing replaces that product's current uploaded photos.

## Categories and subcategories

Choose **All products** in the navigation to open the category directory. It presents the categories and their clickable subcategories in a clear, multi-column layout. Selecting a subcategory opens the relevant filtered products.

In the Admin area, select one or more parent categories, then optionally select the relevant subcategories. To create a subcategory, choose its parent category, enter its name, and select **Add**. A product can belong to multiple categories and multiple subcategories.

Use **Manage categories** in the Admin area to delete a category or an individual subcategory. The site asks for confirmation and removes deleted labels from products that used them.

This is a self-contained browser demo: its password and product changes are saved only in the browser where they are made. They do not sync to other phones or computers. A public, live website needs a secure server, database, and proper user authentication.

## Before publishing

1. Replace `[ADD YOUR BUSINESS PHONE]` and `[ADD YOUR BUSINESS EMAIL]` in `index.html`.
2. Replace each placeholder `gemLink:GEM_HOME` in `product-data.js` with its exact GeM listing URL.
3. Connect the demo callback form in `app.js` to your email service, CRM, or website backend. It currently only confirms the request on screen and does not send or store customer data.

The website intentionally contains no cart, checkout, or payment capability. The only purchase control is **Buy on GeM**, which opens the configured GeM URL in a new browser tab.

## Send callback requests to Gmail

The `backend` folder contains the callback-email service. It sends new callback requests to `thenavella@gmail.com`.

1. In Gmail, turn on two-step verification and create a 16-digit App Password. Google requires two-step verification for App Passwords.
2. Copy `backend/.env.example` to `backend/.env`.
3. Paste the App Password into `GMAIL_APP_PASSWORD`. Do not put it in `index.html`, `app.js`, or any public repository.
4. In the `backend` folder, run `npm install`, then `npm start`.
5. Open `http://localhost:3000` instead of opening `index.html` directly.

For production, deploy the backend and website together, keep `.env` private, and use HTTPS. The callback form posts to `/api/callback` when hosted normally.
