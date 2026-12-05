# Mohit Gupta: portfolio

A static website (HTML, CSS, JavaScript). There is nothing to install or build.

## Preview on your computer

Open `index.html` in a browser, or run:

    python3 -m http.server 8000

then visit http://localhost:8000

## Publish with GitHub Pages

1. Sign in to GitHub and create a **public** repository named `YOUR-USERNAME.github.io`
   (any other name works too; the address becomes `YOUR-USERNAME.github.io/REPO-NAME/`).
2. In this folder, run:

       git init -b main
       git add .
       git commit -m "Add portfolio website"
       git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
       git push -u origin main

3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose
   **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
4. Wait a minute or two, then visit your address.

No terminal? Use **Add file > Upload files** on GitHub and drag in `index.html`,
`favicon.svg`, `.nojekyll`, and the `assets`, `css` and `js` folders.

## Edit the site

| To change             | Edit                                              |
|-----------------------|---------------------------------------------------|
| Text, links, email    | `index.html` (the email is also in `js/main.js`)  |
| Colours and fonts     | the variables at the top of `css/style.css`       |
| Photo                 | replace `assets/avatar.jpg`                       |
| Add a certificate     | add a PDF and JPG to `assets/certificates/`, copy one `<li class="cert ...">` block in `index.html`, add a block to the hero bar, and update the counts. The bar's column count is `repeat(10, 1fr)` in the CSS. |

Everything in the repository is public, including the certificate PDFs and your email address.
