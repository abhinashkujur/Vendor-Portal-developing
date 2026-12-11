OMVERRO Buyer Dashboard visual update

Updated files:
- webapp/buyer/css/style.css: updated News card and colorful Pages tile styling.
- webapp/img/news-banner.svg: added a local procurement/news collage banner asset.

The existing BuyerDashboard.view.xml and BuyerDashboard.controller.js were retained because the uploaded project already contains the News/Pages structure and the tile navigation handler. This keeps existing navigation keys and module routing intact.

To run locally:
1. Extract this ZIP.
2. Open the project folder in VS Code.
3. Run: npm install
4. Run: npm run start

To build:
- npm run build

Note: node_modules is intentionally not included. npm install recreates dependencies from the project package files.
