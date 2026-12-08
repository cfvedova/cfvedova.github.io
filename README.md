# Conor Vedova — personal website

A lightweight, responsive academic portfolio for **cfvedova.github.io**. Plain HTML, CSS, and JavaScript; no package installation or build step.

## Preview locally

From this directory, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. You can also open `index.html` directly in a browser.

## Update your content

Edit **content.js**. It contains your name, photo path, optional contact and CV links, biography, research interests, publications, projects, work history, and modeling tools. Commented examples show each entry’s format. Use plain text; HTML is escaped. Empty optional links are hidden.

- **About Me:** edit `about.background` and `about.interests`; each background string is a paragraph.
- **Publications:** add entries to `publications`; update education and awards in `education`; add research projects to `projects`.
- **Work Experience:** add entries to `experience`, newest first.
- **Modeling:** add entries to `tools`. A tool with an empty `url` shows “Coming soon.” Adding a valid URL activates its “Open tool” link. `icon` can be `brain`, `grid`, `compass`, `book`, or `paper`.
- **Profile:** `profile.jpg` is already used. Update `photo` and `photoAlt` if replacing it.
- **CV:** place your PDF in the repository and set `cv` to its relative path, for example `assets/Conor-Vedova-CV.pdf`.

Work experience is populated from the latest text supplied by Conor, preserving his wording, titles, and dates. The biography, research interests, and publications currently use “coming soon” text.

To change the design, edit **assets/styles.css**. Rendering and shared navigation are in **assets/site.js**. The site uses Google Fonts with local system fallbacks and works if those fonts are unavailable.

The header’s sun/moon button switches between light and dark mode. The site follows the visitor’s system preference until they choose a theme, then remembers that choice in their browser. Theme initialization is in **assets/theme.js** and runs before styles load to avoid flashing the wrong theme during navigation.

Experience entries support a local `logo` image path or a `logoInitials` text fallback. To replace an initials tile, add the correct logo file to `assets/logos/` and set that entry’s `logo` field in `content.js`.

Logo assets were obtained from official organization sites:

- Wu Tsai: https://neuroscience.stanford.edu/themes/custom/stanford_wutsai/favicon.ico
- Stanford Medicine: https://med.stanford.edu/etc/clientlibs/sm/images/SM-Shield-180x180.png
- Stanford University: https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png
- Google: https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png
- Vector Institute: https://vectorinstitute.ai/wp-content/uploads/2023/01/favicon-vector-institute-32x32-1.png
- BookRags: https://www.bookrags.com/favicon.ico
- Future Stars: https://www.futurestars.com/wp-content/uploads/2022/01/logo.png

ICO files were converted to PNG for display. Bibbit’s and Raymond James’s logos were supplied by Conor. ATC Services currently uses initials. Brand artwork remains the property of the respective organizations.

## Add a modeling app

For a static HTML/CSS/JavaScript app, create a folder such as `tools/brain/`, put its `index.html` and other assets there, and set the tool’s `url` in `content.js` to `tools/brain/index.html`. Use relative paths for app assets so they also work on GitHub Pages project sites.

Apps that need a Python server, Streamlit, database, or other backend must be hosted separately. Put that app’s HTTPS URL in `tools` to link to it. GitHub Pages serves static files only.

## Publish on GitHub Pages

1. Sign in to GitHub as **cfvedova** and create a public repository named **cfvedova.github.io**. If it already exists, review its current contents before uploading this site.
2. Upload this directory’s site files and folders to the root of its `main` branch, including `profile.jpg`, `assets/`, and `.nojekyll`.
3. Open the repository’s **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**, and save.
5. Once GitHub finishes deploying, the site will be at **https://cfvedova.github.io/**.

Future commits to that branch update the site. No GitHub Actions workflow is required. The included `.nojekyll` file tells GitHub to serve these static files directly. All site navigation uses relative links, so the same files also work at a project URL such as `https://cfvedova.github.io/portfolio/`.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Nothing has been uploaded or published by creating these local files.
