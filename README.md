# NV-Diamond Project Guide

**Live guide:** https://sadeesha-nawa.github.io/NV-Diamond-Project-Guide/

The project's public overview, interactive setup reference, signal-interface guide and dated progress record. The control architecture uses Red Pitaya directly, including FPGA sequencing through E1 digital I/O.

This repository contains the **shareable website and selected preparation evidence**. The existing `Sadeesha-nawa/NV-Diamond-Project` research-code repository remains separate and private.

## Use the guide

- **Overview and progress:** what the project aims to build, what has supporting evidence, what needs review and what awaits a team update.
- **Interactive setup:** selectable components, mode-specific connections, signal layers, map zoom and a mobile list view.
- **Quick reference:** searchable producers, consumers, intended values and validation status for eight logical signals.
- **Pulse timing:** adjustable offline microwave duration with a fixed 304 ns readout gate.
- **Evidence:** Red Pitaya bench observations, the LM311P draft schematic, the generated sequence, the saved synthetic scan and the original planning sheet.

## Update progress

Edit [`docs/project-data.js`](docs/project-data.js). It is the single project record for:

- `reviewedAt` and `controlEvidenceDate` (ISO dates);
- workstream status, evidence, next action and evidence link;
- architecture decisions, dated milestones and team responsibilities;
- signal interface values and validation notes.

Use **awaiting team update** when current evidence has not been supplied. Keep simulation, design review, logic verification and measured hardware results distinct. Change a status to measured only with a supporting artifact and acquisition context. See [CONTRIBUTING.md](CONTRIBUTING.md).

The interactive component descriptions and diagram are in `docs/app.js`; page structure is in `docs/index.html`; visual styles are in `docs/styles.css` and `docs/project.css`.

## Preview and check

The website is plain HTML/CSS/JavaScript with no build step or package installation.

```sh
python3 scripts/serve.py
```

Open the printed local URL. The preview uses the same `/NV-Diamond-Project-Guide/` prefix as GitHub Pages.

With Node.js installed, run:

```sh
python3 scripts/check_site.py
```

The checker validates scripts, project-record structure, referenced assets, local links and publication paths. Browser verification also covered desktop and mobile interaction flows.

## Publication

GitHub Pages publishes **`main` → `/docs`**. A commit to the publishing source triggers GitHub's Pages build and deployment automatically. No custom GitHub Actions workflow is required for this buildless site.

Only `docs/` is the website publishing source. This repository has no Site-hosting credentials, hardware credentials or connection to physical instruments. The original private Sites deployment is independent; GitHub Pages is the canonical project-guide URL.

## Status basis

The offline control results are from 13 October 2026. Preliminary Red Pitaya and PyRPL bench observations are from 29 November 2026. Documentation was reviewed on 2 December 2026. Current RF, optics, detection and magnetic-field completion awaits updates from those owners. The original planning sheet includes older alternatives; the current guide's architecture decision takes precedence for sequencing.
