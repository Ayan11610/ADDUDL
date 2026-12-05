---
description: Finish a piece of ADDUDL work - verify it, check the plan, update PROGRESS.md, then offer a commit
---

Follow `CLAUDE.md` sections 6 and 7 for the work done in this session:

1. Verify the work yourself, following each feature's "Claude Code verifies" line in `docs/PHASE-1-PLAN.md`. Use Playwright to open every screen and flow built, take screenshots, and compare them with the PNGs in `docs/design/screens/png/` (layout, text, spacing, states), allowing only for the parts `docs/SCREENS.md` notes as left out. Call the backend endpoints too, including the 401 and 403 cases (wrong role, not the owner, blocked, unverified doctor, upload gate). Fix anything that fails or does not match, then check it again.
2. Report what you checked, what passed, what failed and what you could not check, with screenshots where useful. Do not give me test steps.
3. Tick the acceptance criteria met in `docs/PHASE-1-PLAN.md` and list the ones still open.
4. Check that no new file is over about 250 lines, that nothing outside Phase 1 scope was added (`CLAUDE.md` section 8), that no table or column outside the ERD was added, and that no sample MRI image was added. Check that the project has no test files, fixtures, test scripts, test runner setup or screenshots. Keep all testing files in a temporary folder outside the repository. Delete the scripts and generated images after checking, the screenshots after reporting, and the temporary Supabase users, rows and Storage objects you created.
5. Add a new entry at the top of the log in `PROGRESS.md` and update its status table and open questions. Record any decision I made in `docs/DECISIONS.md`.
6. Ask me if I am satisfied with the work. If yes, show the files to commit and a short one-line commit message (no co-author or AI lines), and commit after I agree.
7. Ask me whether to push. Push only after a clear yes, then note in `PROGRESS.md` that it is pushed so the other team member can pull.
