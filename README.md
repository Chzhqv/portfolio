# Nikita Chizhikov - Portfolio

A portfolio styled like a Debian desktop app window: plain HTML, CSS and JavaScript, no build step.

## Run it locally

```sh
python3 -m http.server 8080 --directory src
```

Then open <http://localhost:8080>.

## Where the content lives

| What | File |
| --- | --- |
| Hero, about, contact | `src/index.html` |
| Experience, projects, skills | `src/js/data.js` |
| Project cover pictures, profile photo | `src/assets/` |
| Colours | the `:root` block at the top of `src/css/styles.css` |
| Resume | `src/Nikita_Chizhikov_Resume.pdf` |

## Deploy

Live at <https://chzhqv.github.io/portfolio/>.

Every push to `main` runs `.github/workflows/main.yml`, which publishes `src/` to GitHub Pages.
