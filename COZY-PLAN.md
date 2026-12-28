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
