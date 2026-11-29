# CSC 190 GUI screenshots

Capture the running BPK frontend, not Figma or the client's former website. The public demo uses sample data.

From the repository root, run these commands in PowerShell (requires Node.js and network access):

```powershell
npx --yes playwright install chromium
npx --yes playwright screenshot --viewport-size="1440,900" --wait-for-timeout=2000 "https://airforcecoder.github.io/bpk/#/" "docs/screenshots/home.png"
npx --yes playwright screenshot --viewport-size="1440,900" --wait-for-timeout=2000 "https://airforcecoder.github.io/bpk/#/menu" "docs/screenshots/menu.png"
npx --yes playwright screenshot --viewport-size="1440,900" --wait-for-timeout=2000 "https://airforcecoder.github.io/bpk/#/catering" "docs/screenshots/catering.png"
npx --yes playwright screenshot --viewport-size="1440,900" --wait-for-timeout=2000 "https://airforcecoder.github.io/bpk/#/admin/login" "docs/screenshots/admin-login.png"
```

For product details and a populated cart, open the website in your browser, select a product and size, capture the modal, add the product, and capture the cart. Save these as `product-details.png` and `cart.png`. Avoid capturing personal or customer information.

Review each screenshot for loading errors and confirm it depicts the current GUI. Replace the placeholder paragraph in the root README with image references such as:

```markdown
### Home
![BPK homepage](docs/screenshots/home.png)

### Menu
![BPK menu](docs/screenshots/menu.png)

### Product details
![Product details](docs/screenshots/product-details.png)

### Shopping cart
![Shopping cart](docs/screenshots/cart.png)

### Catering
![Catering form](docs/screenshots/catering.png)

### Admin login
![Admin login](docs/screenshots/admin-login.png)
```

Commit the images and README together on the documentation branch. Replace the draft project wordmark with the client-approved logo if available.
