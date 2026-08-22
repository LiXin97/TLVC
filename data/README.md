# Data

Not yet released. When they land, this directory will hold the released score
matrices, policy tables, and per-target feature tables.

## Planned contents and size budget — read before adding files

This repository is published as a GitHub Pages site, and **a Pages site is capped
at 1 GB**. Every file here counts toward that cap, and every file is also directly
downloadable at `https://lixin.ai/TLVC/data/<name>`. Git itself warns above 50 MB
per file and refuses above 100 MB.

Rough sizes for this project:

| Artifact | Estimate | Where it belongs |
| --- | --- | --- |
| Score matrix (34 targets × 300 problems × K=64 × 9 verifiers) | ~25 MB as parquet/npz float32; ~60 MB as CSV | here, as **parquet** |
| Policy tables, per-target features, winner matrices | < 1 MB | here |
| Candidate banks (the ~650k generated traces) | 20+ GB | **Hugging Face**, linked from the page |

So: derived tables and score matrices here, raw candidate text on a Hugging Face
dataset. Add a link pill to the hero in `../index.html` when the dataset is up.
