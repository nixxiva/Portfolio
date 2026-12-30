# Cozy Room + Retro Desktop | Phase 0–1

## 0 · Audit

Local master cca7e98. The detective archive at / is the Quick View destination. React 19, Vite, Tailwind 4 and BrowserRouter are sufficient. The production build and lint pass with dependencies copied from the original checkout. Initial JS is 98.23 kB gzip. No test script. GitHub freshness and browser screenshots remain unverified.

ProjectsSection.jsx owns four records (Mealiably, Kanto Finds, Real Estate Web System, Paw-Tac-Toe). SkillsSection.jsx owns groups. Extract only those constants to shared modules and keep ordering, links and existing rendering. Reuse HeroSection's CV and ContactSection's mailto link. The archive uses Sarah Angelica Bustinera while mockups use Nica. Keep existing professional identity on the CV and archive. Confirm nickname before release.

## 1 · Architecture decision

- First capture / at 390×844 and 1440×900. Add lazy /play and /play/desktop routes in src/App.jsx before the wildcard. Keep / and wildcard behavior unchanged. Check host fallback on direct reload.
- src/interactive/PlayShell.jsx owns outfit, lighting and active window state via React reducer. Room and Desktop share it. Keep drag coordinates local to Desktop. Save only outfit and lighting, tolerate unavailable storage. Back to Room works on direct desktop entry.
- Use CSS Modules under a scoped root. Check inherited src/index.css styles. Use real buttons, links and dialogs, CSS transforms and pointer events. No game engine required.
- Compose separate room, seated avatar, furniture, Buchi and foreground layers on one aspect-ratio stage. Anchor labels and controls to that stage. Keep interactive text out of artwork. Use a stacked menu on narrow screens.

## Implementation gates after approval

2. Prepare clean room plate, foreground, lighting, desk, shelf, lamp, wardrobe, frame, Buchi poses and matching portrait/seated pairs for charcoal headphones (default), forest green and burgundy. Approved images are references. Check alignment by toggling each layer.
3. Room. Open projects, skills, contact and CV from keyboard and touch. Quick View opens /.
4. Desktop. Open all four records, test minimize, restore, close and focus. Constrain windows to viewport.
5. Connect scenes. Test zoom, reduced motion, browser back, refresh and focus return.
6. Wardrobe and Buchi. Verify all outfits across scenes, day/night, pet, wake and wag.
7. Mobile. Test 360, 390, 768 and 1440 px widths. No clipped controls. Single focused window on mobile.
8. Verify build, lint, keyboard and touch flows. Compare archive screenshots and initial network requests. No new room assets on /.
9. Review a private preview after permission. Recheck remote base before integration. No push, merge or release without approval.

Rollback before release is simply to keep serving master. After integration, revert the feature merge and redeploy the previous verified build.

## Phase 4 — Retro Desktop

- [x] Confirm the Phase 3 base and the approved 1586 × 992 screenshot. Keep the room and the archive isolated.
- [x] Build the desktop shell and the project explorer independently. Use the existing project, bio and skills data.
- [x] Keep room state in Room across navigation. Desktop owns the window stack. Each app owns its own content state.
- [x] Check the integrated build and standalone preview on desktop, touch, keyboard and reduced motion.

The monitor opens /play/desktop. Keep the room in memory, including its sunset or night setting. The desktop starts with a red jacket, About Me behind Projects, a Manila clock and muted click sounds. Use a taskbar for restoring windows and Start for Skills and Back to Room. Include Resume, Contact, a Trash surprise and occasional Buchi visits. Show two project icons per page with arrows, list view, and detail links. Returning restores the existing room.

### Regression checks

1. Enter through the monitor. Drag the background title bar on the first press. Close a background window. Reopen it from Start and tab to its controls.
2. Browse both pages in grid and list views. Open a project and cycle through all four records. Minimize and restore Projects and confirm the page is preserved.
3. Change the outfit and lamp in the room. Enter the desktop and return via Start or browser Back. Check focus returns to the monitor and the room still shows the selected outfit and lighting.
4. Check a direct load at /play/desktop, including Back to Room. On mobile, use the taskbar to switch between single foreground windows.
5. Compare / against the previous build and confirm it requests no new interactive artwork. Verify the deployed host's deep-link fallback before release.

## Phase 8 — Performance and regression checks

The current routes are `/` for Cozy Village, `/desktop` for Retro and `/classic` for the archive. These supersede the original preview paths. View All Projects opens the Village dialog.

### Local production builds

The figures below sum the uncompressed sizes of distinct files requested on a fresh visit, before any interaction. Chromium requested the same totals at 390×844 and 1440×900. These are file sizes, not measured Vercel transfer times.

| Entry route | Baseline 34439df | Phase 8 |
| --- | ---: | ---: |
| Village | 6,913,507 B | 5,576,449 B |
| Direct Retro | 10,780,759 B | 3,283,775 B |
| Classic | 717,713 B | 720,043 B |

### Repeat before release

1. Run `npm run lint` and `npm run build`. Start `npm run preview`. With browser caching disabled, open each route separately. Check that Village skips Retro artwork and Classic fonts, direct Retro skips the Village backgrounds, and Classic skips both scenes.
2. On a phone, open a project in Retro and rotate. Verify that the project stays open and both actions are visible. Press Home from the detail screen using the keyboard and check that focus returns to Projects.
3. On desktop, open View All Projects and verify that Close is fully readable. Open Skills from the bag, tab into the scrollable content and use End. Escape returns focus to the bag. Check the monitor transition in both directions with and without reduced motion.
4. Open all four Classic project details. Verify that thumbnails and full-size screenshots load, and that demo and code destinations match Village.
5. Check the public deployment after release. All three routes share the Village card. Verify the absolute URLs in `index.html` and confirm that `/village-preview.jpg` returns the 1200×630 JPEG. Update the URLs if the public domain changes.

## Phase 9 — Private preview QA

Compared live production with PR #6 (8997ada) and the local fixes. The PR base 37b3824 shares its Git tree with 34439df. Production and Phase 8 both showed the forest hover artifacts, bed fragments, direct Resume downloads and missing blink. The same clipping rules existed before WebP conversion.

- The original illustration contains the seated figure, portrait and awake Buchi. Scaling loose crops moved parts of the surrounding scene over those figures. The Village now clears those locations with the existing evening plate and uses fitted SVG masks for the three moving crops. The original 1.055 hover scale and outfit controls remain.
- Commit c82761f removed the portrait eyelids introduced in e6d888f. The restored blink closes for 100 ms every five seconds with motion enabled. Reduced motion disables it.
- Both Village Resume entries open the existing dialog. The single-page preview loads on demand. Open PDF and Download CV use the original file. Regenerate the preview when replacing the CV with a single-page PDF using `pdftoppm -singlefile -scale-to 2000 -jpeg -jpegopt quality=88,optimize=y public/resume/Sarah_Bustinera_CV.pdf public/resume/Sarah_Bustinera_CV`. Revisit the preview if the page count changes.

### Verification

- Lint and production build passed. Local Chromium regression checks passed at 360×800, 390×844, 768×1024 and 1440×900 for artwork isolation, deferred CV loading, reduced motion, outfit changes, monitor return, Classic project images and links, and direct Retro entry. The Resume actions also fit 320×568 and 844×390. A local HTTP download matched the original PDF byte for byte.
- With a fixed clock and reduced motion, Retro matched the approved baseline pixel for pixel at 390×844, 768×1024 and 1440×900. Village screenshots differ around the artwork. Reviewed hover crops for all outfits and Buchi at the original 1670×941 stage size.
- The authenticated Phase 9 preview at commit `eab29ee` served Village, Retro, Classic and the 1200×630 JPEG. The CV preview decoded at 1415×2000. Manual QA was completed before merge.

### Production verification · 2026-12-30

[PR #6](https://github.com/nixxiva/Portfolio/pull/6) merged into `master` as `2615348`. Its Git tree matches the reviewed preview. Vercel reported a successful production deployment.

- Chromium passed at 360×800, 390×844, 768×1024 and 1440×900 against [the public site](https://portfolio-iota-dun-95.vercel.app/). Checks covered direct entries, artwork isolation, reduced motion, portrait blinking, outfit changes, monitor focus, the CV preview and PDF response, and all four Classic project details.
- The public routes `/`, `/desktop` and `/classic` returned HTTP 200 with the expected canonical and social URLs. The [social image](https://portfolio-iota-dun-95.vercel.app/village-preview.jpg) returned HTTP 200 as a 1200×630 JPEG and matched the reviewed file byte for byte.
