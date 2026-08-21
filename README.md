# Target-Local Verifier Choice in Best-of-K Reasoning Selection — project page

Static project page for the EMNLP 2026 Findings paper.
Xin Li, Hao Jiang, Weisi Lin.

No build step, no dependencies. Three files:

| File | What it holds |
| --- | --- |
| `index.html` | All prose, tables, and page structure |
| `style.css` | Design tokens + components (light/dark) |
| `script.js` | Figure data + SVG chart drawing + page chrome |

Open `index.html` in a browser, or `python3 -m http.server` in this directory.

This directory is the whole repo. Anything that is not meant to be public —
review-cycle drafts, working notes, submission-time PDFs — lives one level up in
the parent folder and is therefore never inside the repository at all.

The only PDF that belongs here is the camera-ready. Drop it in as `paper.pdf` and
the hero link works with no other edit; `.gitignore` excludes every other `*.pdf`
as a second line of defence.

---

## Placeholder links to replace

Three hero links in `index.html` are placeholders (marked with a `TODO(author)`
comment right above them), plus one in the top nav:

| Where | Current value | Replace with |
| --- | --- | --- |
| Hero — Paper | `./paper.pdf` | drop the camera-ready PDF in this folder as `paper.pdf` |
| Hero — arXiv | `https://arxiv.org/abs/XXXX.XXXXX` | the real arXiv ID once posted |
| Hero + top nav — Code | `https://github.com/LiXin97/TLVC` | the real repo, if the name differs |
| Hero — "links coming soon" pill | — | delete the `<span class="pill pill--soon">` once the three above are live |

Also worth a second look before publishing:

- **Affiliation line** in the hero byline currently reads *"Nanyang Technological
  University, Singapore"* for all three authors. Correct it if any coauthor is
  elsewhere.
- **BibTeX** in the footer has no pages/publisher fields yet — swap in the ACL
  Anthology entry when the proceedings appear.

## Deploying

The page is designed to live at `https://lixin.ai/TLVC/`, i.e. a GitHub Pages
**project** repo under the same account whose user site already carries the
`lixin.ai` custom domain:

```bash
git init
git add .
git status           # <- confirm only the site files are staged
git commit -m "Project page for Target-Local Verifier Choice (EMNLP 2026 Findings)"
git remote add origin git@github.com:LiXin97/TLVC.git
git push -u origin main
```

Then enable Pages on the repo (Settings → Pages → deploy from `main`, root).
No `CNAME` file is needed here; project pages inherit the account's custom domain.

If you pick a different repo name, update the three places that hard-code the URL:
`og:url`, `<link rel="canonical">`, and the GitHub links.

---

## Editing the figures

Every chart is drawn from the `DATA` block at the top of `script.js` — no chart
library, no external requests. To fix a number, edit the object and reload:

| Constant | Figure | Source in the paper |
| --- | --- | --- |
| `HEADROOM` | Hero: three reference points | Table 26 |
| `WINNERS` | Part 03: local winners vs fixed PRM | Figure 3 |
| `FEATURES` | Part 04: candidate-feature trajectories | per-target feature table |
| `POLICIES`, `ORACLE_REF` | Part 05: forest plot | Table 1 |
| `MCURVE` | Part 05: label-budget curve | Table 2 |

Numbers that appear in the prose and HTML tables are **not** in `script.js` — edit
them in `index.html`. Each chart is paired with a table or with the same values in
prose, so the page still reads correctly with JavaScript disabled.

## Numbers on this page follow the camera-ready revision

Where the camera-ready corrects the submitted version, this page uses the corrected
value. In particular:

- 34-panel fixed-PRM mean **43.5%** (not 44.1%); the `+1.6 pp` oracle headline is
  unchanged.
- Second-pass winner split **8/3/1** PRM/V4/ORM.
- Combined diagnostic target-LOO **27/32**.
- Template robustness **10/12** (open CoT) and **10/11** evaluable (structured steps).
- Cross-lineage verifier columns (Skywork-Reward-V2, RLHFlow Llama-3.1 PRM) and the
  22-target `T=1.0` decoding grid are rebuttal additions committed to the
  camera-ready; they appear in Part 06.

Reviewer text is deliberately not quoted anywhere on the page.
