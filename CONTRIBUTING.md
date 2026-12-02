# Updating the project guide

Use a branch and pull request for team edits, or commit a reviewed update directly to `main`. GitHub Pages republishes the `docs/` publishing source automatically.

## A progress update

Edit the relevant workstream in `docs/project-data.js`:

1. Set the accurate status and evidence type. Existing kinds are `verified` (offline/logic verification), `draft`, and `unreported`. The display also supports `measured` and `inprogress` when appropriate.
2. Describe what was actually completed. A configured device, a simulated result and a physical measurement are different milestones.
3. Link the evidence. Put shareable figures or measurement records in `docs/assets/`, then use a relative link such as `assets/rf-source-check.svg`. Include instrument settings, units and acquisition context in the record.
4. Record the next concrete action or unresolved dependency.
5. Update `reviewedAt`. Preserve the date of older control evidence unless that evidence itself has changed.
6. Add a dated milestone when there is a substantive result or architecture decision.

Use **awaiting team update** when evidence has not been provided. Do not infer that another owner's work is unstarted. Avoid an overall completion percentage: the workstreams have different validation requirements.

## Technical changes

- Update `signals` in `docs/project-data.js` for reviewed signal-interface changes.
- Update the matching component and connection in `docs/app.js` when the architecture changes.
- Keep Red Pitaya as the sequencer board. The current standalone FPGA image is separate from PyRPL.
- Add measured physical timing, polarity, loading and pin assignments only after verification.
- Keep generated designs and synthetic data labeled with their provenance.
- Keep links relative so they work under the GitHub Pages repository path.

Run `python3 scripts/check_site.py` before publishing. For interface or layout edits, preview on both a desktop and a narrow screen, then check mode switching, selected-component links and signal search.

The public guide contains selected documentation and evidence. Research code and internal working material can remain in the separate private project repository.
