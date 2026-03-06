# Productivity Suite Chrome Extension (Manifest V3)

## Overview

Productivity Suite is a multi-feature Chrome Extension built using **Manifest V3** to improve browsing productivity.
The extension provides tab session management, persistent note-taking, website blocking, custom new tab dashboard, and data export functionality.

This project demonstrates usage of Chrome Extension APIs including **Tabs API, Storage API, Context Menus API, Commands API, and Scripting API**.

---

## Features

### 1. Tab Session Management

Users can save all open tabs in the current window as a named session and restore them later.

**Functions:**

* Save current window tabs
* Restore saved tab sessions
* Sessions stored using `chrome.storage.local`

---

### 2. Persistent Notes

Users can write and save notes directly from the extension popup.

**Features:**

* Save notes
* Notes persist after closing popup
* Notes displayed in new tab dashboard

Stored using:

```
chrome.storage.local
```

---

### 3. Website Blocker

Users can block distracting websites.

**Functions:**

* Add hostname to blocklist
* Block navigation to those websites
* Settings stored using:

```
chrome.storage.sync
```

---

### 4. Custom New Tab Dashboard

The extension overrides Chrome's default new tab page.

The dashboard displays:

* Saved notes
* Saved tab sessions

---

### 5. Context Menu Integration

A context menu option allows users to quickly add the current page to notes.

Right-click option:

```
Add page to notes
```

---

### 6. Keyboard Shortcuts

Keyboard commands are defined in the extension.

Example shortcuts:

```
Ctrl + Shift + P → Open Popup
Ctrl + Shift + S → Save Tab Session
```

---

### 7. Export Data

Users can export all stored extension data as a JSON file.

The exported file contains:

```
sessions
notes
blockedSites
```

File name:

```
productivity_suite_export.json
```

---

## Technologies Used

* HTML
* CSS
* JavaScript
* Chrome Extension APIs
* Webpack

---

## Project Structure

```
productivity-suite-extension
│
├ manifest.json
├ background.js
├ package.json
├ webpack.config.js
├ README.md
├ .env.example
│
├ src
│   ├ popup
│   ├ options
│   └ newtab
│
├ public
│
└ dist
```

---

## Installation (Development Mode)

1. Clone or download the project.

2. Install dependencies:

```
npm install
```

3. Build the project:

```
npm run build
```

4. Open Chrome and navigate to:

```
chrome://extensions
```

5. Enable **Developer Mode**.

6. Click:

```
Load Unpacked
```

7. Select the project **dist folder**.

The extension will now be loaded in Chrome.

---

## Testing Features

### Save Session

1. Open multiple tabs.
2. Click extension popup.
3. Click **Save Session**.

### Restore Session

Click **Restore Session** from popup.

### Notes

Write notes in popup and click **Save Notes**.

### Website Blocking

1. Open Options Page.
2. Add a hostname (example.com).
3. Visit that site to see it blocked.

### Export Data

Click **Export Data** on the options page to download all stored data.

---

## Author

Suchitra

---

## License

This project is developed for educational and assessment purposes.
