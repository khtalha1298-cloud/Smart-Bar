# Smart Bar — Intelligent Chrome Tab Organizer

**Smart Bar** is a Google Chrome extension that helps users manage crowded browser tabs through a color-coded vertical side panel. It was developed by **Khwaja Talha Hassan** and **Wasiq Mansoor** as an HCI & CG lab final project at **SZABIST Islamabad**.

## Overview

When many tabs are open, Chrome's horizontal tab strip becomes crowded and page titles can be difficult to identify. Smart Bar provides a more organized view by displaying open tabs in a vertical sidebar and grouping recognized websites into categories.

## Key Features

- **Vertical tab sidebar:** View open browser tabs in a dedicated Chrome side panel.
- **Automatic grouping:** Organizes recognized websites into categories including AI, Google, Education, Social, Work, Entertainment and News.
- **Unorganised group:** Keeps websites that do not match the category rules visible in a separate group.
- **Search:** Filter open tabs by page title or website.
- **Tab management:** Switch to a tab, close a tab, or open a new tab from the sidebar.
- **Custom categories:** Create and rename categories and move tabs between groups.
- **Focus Mode:** Keep a selected category expanded while collapsing unrelated groups. Tabs are not closed.
- **Open All / Quick Launch:** Reopen saved websites together and reuse matching tabs that are already open to avoid duplicates.
- **Collapsible groups:** Expand or collapse categories to keep the sidebar tidy.
- **Local storage:** Save categories, favorite websites and settings using Chrome Storage.

## Technologies Used

- HTML
- CSS
- JavaScript
- Chrome Extension Manifest V3
- Chrome Side Panel API
- Chrome Tabs API
- Chrome Storage API

## Repository Contents

```text
Smart-Bar/
├── Extension/
│   └── Smart Bar/
│       ├── manifest.json
│       ├── background.js
│       ├── categorizer.js
│       ├── sidepanel.html
│       ├── sidepanel.css
│       ├── sidepanel.js
│       └── storage.js
├── Documentation/
│   ├── Smart-Bar-Project-Proposal.pdf
│   ├── Smart-Bar-Project-Report.pdf
│   └── Smart-Bar-Presentation.pptx
└── README.md
```

The extension source files are provided in the `Smart Bar/Smart Bar/` folder inside the supplied ZIP archive. The documentation folder above is the suggested location for the proposal, report and presentation after uploading them to this repository.

## Installation

1. Download or clone this repository.
2. Extract the project ZIP if the extension folder is still compressed.
3. Open Google Chrome and visit `chrome://extensions/`.
4. Turn on **Developer mode**.
5. Click **Load unpacked**.
6. Select the inner **Smart Bar** folder that directly contains `manifest.json`.
7. Open the Smart Bar side panel in Chrome to use the extension.

## Privacy

Smart Bar is designed to keep its categories, saved websites and settings on the user's computer through Chrome Storage. It does not require a user account or cloud-sync service.

## Limitations and Future Improvements

- The current project targets desktop Google Chrome.
- Some websites may need manual categorization if they are not covered by the grouping rules.
- Settings do not synchronize between devices.
- Chrome may restrict extension actions on certain browser or system pages.

Possible future improvements include:
- An undo option for accidentally closed tabs.
- Import and export for categories and saved websites.
- Keyboard shortcuts for search and tab switching.
- Support for additional Chromium-based browsers.

## Project Team

| Member | Role |
|---|---|
| Khwaja Talha Hassan | Project Lead |
| Wasiq Mansoor | Team Member |

**Course:** HCI & CG — BSCS-3C  
**Institute:** SZABIST Islamabad  
**Submitted to:** Sir Ammad Noor

---

*This repository contains the Smart Bar extension source code and its supporting project documentation.*
