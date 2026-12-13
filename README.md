# Metro Budget Portal

Static site for the Los Angeles County Metropolitan Transportation Authority budget portal. It follows the look of [metro.net](https://www.metro.net/): black header, Atkinson Hyperlegible Next, and Metro photography.

## Publish on GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to `main` and the folder to `/ (root)`, then save.

Pages serves each folder’s `index.html`, so `/budget-book/` stays a clean address. The empty `.nojekyll` file tells Pages to publish these files as they are, instead of running them through Jekyll.

Styles, images, and section links are relative (`css/styles.css`, `../budget-book/`), so the site works both as a project site (`https://<user>.github.io/<repository>/`) and at the root of a host.

The published URL appears at the top of the Pages settings after the first deploy.

## Pages

| Address | Contents |
| --- | --- |
| `/` | Home |
| `/budget-book/` | FY27 Adopted Budget and Summary |
| `/my-metro-budget/` | My Metro Budget and Priorities |
| `/budget-documents/` | Budget books, financial reports, audits, and other files |
| `/budget-process-timeline/` | Budget process timeline |
| `/local-transportation-funding-programs/` | Local transportation funding programs |
| `/local-transportation-funding-book/` | Local Transportation Funding Book |
| `/local-return-management-system/` | Local Return Management System |
| `/tda-article-8/` | Transportation Development Act Article 8 |
| `/budget-briefings-meetings-schedule/` | Budget briefings and meetings |
| `/leave-a-comment/` | Comment form |

## Preview locally

Opening `index.html` from the desktop does not resolve the section folders. From this folder:

```bash
python3 -m http.server 8765
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).
