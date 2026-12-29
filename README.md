# System Developers website
- Contacts: edit `SITE` in `js/app.js`.
- New product: add one object to `js/products.js` (id, category, name, overview, problems, customers, benefits, modules: 3 lists of [title, description, benefit], prices: 3 rows of [license, support, hosting]). A mockup is optional: add the id to `MOCK` in `js/app.js`.
- GitHub Pages: upload these files to the repository root on `main`.
- Direct form sending (PHP hosting only): upload including `api/`, set `endpoint:"api/contact.php"` in `SITE`, and test that mail arrives.
