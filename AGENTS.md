# AGENTS.md — Frontend Frames
Static HTML/CSS/JS magazine. No framework, no build step, no package.json.
- App root: `dashboard/` (index.html, magazine.css/js, tokens.css, customize.js, detail-bar.js)
- `dashboard/animation/` motion studies; `dashboard/designs/<slug>/` core sites; `dashboard/prompts/*.txt` recreation prompts; `dashboard/media/` recordings/posters.
- Sidebar markup duplicated in index.html + animation/index.html — edit both, keep consistent.
- Preserve existing URLs/slugs. Do not rename designs/* routes.
- Sensitive: designs/* content, media binaries (cannot push via connector), prompts text.
- Validation: node --check on JS; render 360/390px + desktop, overflow 0, check .page inside .app (y=0) after sidebar edits.
- Lessons: extra </div> once closed .app causing blank mobile page; verify rendered flow per state before claiming live.
