# FIT2179 Data Visualisation 2 - Australia's Scam and Cybercrime Pressure Points

This is a GitHub Pages-ready FIT2179 Data Visualisation 2 project.

## Topic

**Australia's scam and cybercrime pressure points.**

The project uses official Australian sources to tell a story about scam losses, cybercrime report geography, sectors under pressure, and practical defensive lessons for everyday Australians.

## Why this topic works for the assignment

- It is Australian and understandable to a general Australian audience.
- It is not on the banned topic list.
- It uses current real-world data.
- It combines data from two different official sources:
  1. National Anti-Scam Centre / Scamwatch Targeting scams report 2025.
  2. Australian Signals Directorate Annual Cyber Threat Report 2024-2025.
- It includes at least one geographic map.
- It includes more than 10 Vega-Lite visualisations and uses a substantial number of different idioms.
- The JSON specs are human-readable in `js/specs/`.
- Data files are kept small in `data/`.

## File structure

```text
index.html
css/style.css
js/main.js
js/specs/*.json
data/*.csv
docs/moodle_500_words.txt
docs/sketch_layout_to_copy_by_hand.txt
docs/checklist.md
```

## How to run locally

Open `index.html` directly in a browser. If some charts do not load due to browser restrictions on local files, run a simple local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How to publish on GitHub Pages

1. Create a new public GitHub repository, for example `fit2179-dv2-scams`.
2. Upload all files and folders from this project.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save.
6. Wait until GitHub gives you a public Pages URL.
7. Open the URL in an incognito/private window to confirm it is publicly accessible.

## Moodle submission

Submit:

1. The GitHub Pages URL for the visualisation.
2. A GitHub URL to a PDF containing a photo/scan of your **hand-drawn** sketch.
3. The 500-word Moodle form response. A ready-to-edit draft is in `docs/moodle_500_words.txt`.

## Important

Do not submit without checking:

- Your visualisation URL is public.
- Your JSON spec files are visible in the repository.
- Your sketch is hand-drawn, not digitally created.
- Your Data Visualisation 2 domain is clearly different from your Data Visualisation 1 domain.
- The page loads quickly.
