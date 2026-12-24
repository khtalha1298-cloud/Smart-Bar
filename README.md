# Smart Bar

A vertical browser tab organizer extension for Chrome. Built for HCI evaluation.

## Installation for Testing
1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Turn on **Developer mode** (toggle switch in the top right corner).
3. Click **Load unpacked**.
4. Select the `Smart Bar` project folder on your computer.
5. Pin the extension to your toolbar, and click its icon to open the Chrome side panel.

## Side Panel Position and Width
- To move the panel to the left, open Chrome **Settings → Appearance → Side panel** and choose **Show on left**.
- To make it narrower or wider, drag the panel's inner edge. Chrome controls the side panel's position and width; extensions cannot change those browser-level settings themselves.
- Turn on **Focus Mode** and choose a category to emphasize it while keeping every browser tab open. Turning Focus Mode off restores the previous collapsed-category layout.
- Open the gear menu to add or remove links used by **Quick Launch**.
- Google apps are grouped under **Google**, while explicitly listed AI, Social, and Entertainment sites use their matching categories.

## Implemented in Phases 1-5:
- **Phase 1 & 2:** Project structure, manifest generation, side panel injection.
- **Phase 3:** Tab rendering, tab deletion, active tab highlighting, real-time sync with browser events.
- **Phase 4:** Rule-based automatic categorization (AI, Education, Social, Work, Entertainment, News, Unorganised) with pastel color scheme.
- **Phase 5:** Real-time search (by title/URL), New Tab button, and Open All (Quick Launch) preventing duplicate tabs.
