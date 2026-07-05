# Mira's Dark Mode (for Google Docs)

A sleek, lightweight browser extension that brings a true dark mode experience to Google Docs. Built for Firefox and Zen Browser.

![Icon](icons/icon-128.png)

## Overview

Unlike many dark mode extensions that global-invert pages and break Google Docs' complex Canvas rendering (resulting in black-on-black text), **Mira's Dark Mode** surgically targets the specific editor, ribbon, and menu containers.

- White document paper becomes dark paper.
- Black text becomes readable light text.
- Ribbons, toolbars, sidebars, and pop-up menus are inverted properly.
- Images, profile pictures, and avatars retain their original colors.

## How to Install (Locally)

Since this is a personal unlisted extension, you can load it into Firefox (or Zen Browser) as a temporary add-on:

1. Download the code (or grab the `miras-dark-mode.zip` from this repository).
2. If you downloaded the ZIP, extract it to a folder.
3. Open your browser and type `about:debugging#/runtime/this-firefox` into the address bar and hit Enter.
4. Click the **Load Temporary Add-on...** button.
5. Navigate to the folder where you extracted the files, and select the `manifest.json` file.
6. Open any Google Doc. The dark mode will apply automatically!

*(Note: Temporary add-ons in Firefox will be unloaded when you close the browser, so you may need to reload it on your next session unless it is packaged and signed through Mozilla's Developer Hub.)*

## Features
- Complete Dark Mode for `docs.google.com/document/*`.
- Support for dynamically loaded elements like right-click context menus (`.goog-menu`) and sidebars.
- Built using **Manifest V3** for modern extension standards.

## Development

To make tweaks or changes to the styling:
1. Open `dark-mode.css`.
2. Edit the CSS filters or add classes as Google Docs updates its UI.
3. Go to `about:debugging#/runtime/this-firefox` and click **Reload** on the extension to see your changes live.
