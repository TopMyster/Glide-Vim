# Glide Browser Vim Style Configuration

A keyboard driven configuration for [Glide Browser](https://glide-browser.app/), inspired by Qutebrowser and Vim.

Designed for Linux, macOS, and Windows, this setup focuses on fast keyboard navigation, minimal UI, automatic toolbar hiding, clipboard shortcuts, and quick access to Firefox settings.

## Features

* Vim style keyboard navigation
* Keyboard driven tab management
* Link hints for mouse free browsing
* Auto hiding URL and navigation toolbar
* Persistent tab bar
* Clipboard URL navigation
* Custom Firefox commands
* Space based leader key shortcuts
* Minimal, distraction free browser interface

## Keybindings

### URL Navigation

| Shortcut | Action |
|---|---|
| `o` | Open URL in current tab |
| `O` | Open URL in new tab |
| `p` | Open clipboard URL in current tab |
| `P` | Open clipboard URL in new tab |
| `yy` | Copy current URL |
| `yt` | Copy current page title |
| `f` | Activate link hints |

### Tab Management

| Shortcut | Action |
|---|---|
| `J` | Next tab |
| `K` | Previous tab |
| `d` | Close current tab |
| `u` | Reopen closed tab |
| `Space + t` | Open new tab |

### History Navigation

| Shortcut | Action |
|---|---|
| `H` | Go back |
| `L` | Go forward |

### Vim Scrolling

| Shortcut | Action |
|---|---|
| `gg` | Scroll to top |
| `G` | Scroll to bottom |
| `Ctrl + d` | Scroll half page down |
| `Ctrl + u` | Scroll half page up |

### Configuration

| Shortcut | Action |
|---|---|
| `:` | Open command line |
| `Space + r` | Reload configuration |

## Browser Interface

### Auto Hiding Navigation Toolbar

* Tab bar remains permanently visible.
* URL and navigation toolbar stays hidden during normal browsing.
* URL toolbar appears when the address field is focused.
* `Cmd + L` can be used to edit the current URL.
* Hidden navigation toolbar space is reclaimed.
* Compact density support.
* Customization mode preserves toolbar accessibility.

The goal is to maximize webpage viewing space while keeping navigation accessible.

## Clipboard Navigation

| Shortcut | Action |
|---|---|
| `p` | Paste and open URL |
| `P` | Paste and open URL in new tab |
| `yy` | Copy current URL |
| `yt` | Copy current page title |

## Firefox Commands

| Command | Description |
|---|---|
| `:settings` | Firefox settings |
| `:privacy` | Privacy and security |
| `:search` | Search engine settings |
| `:bookmarks` | Bookmarks library |
| `:history` | Browsing history |
| `:downloads` | Downloads manager |
| `:passwords` | Saved passwords |
| `:extensions` | Extension manager |
| `:themes` | Themes and add ons |
| `:config` | Advanced Firefox configuration |
| `:support` | Troubleshooting information |
| `:about` | Firefox information |
| `:sync` | Firefox Sync settings |
| `:home` | Firefox home |
| `:newtab` | New tab page |

## Recommended Extension

### Adaptive Tab Bar Color

[Install Adaptive Tab Bar Color](https://addons.mozilla.org/en-US/firefox/addon/adaptive-tab-bar-colour/)

Automatically adapts browser toolbar colors to the currently active website.

## Installation

### Requirements

* macOS
* [Glide Browser](https://glide-browser.app/)

### Setup

1. Open Glide Browser.
2. Open the configuration editor using `:config_edit`.
3. Paste the configuration into your config file.
4. Save the file.
5. Reload using `:config_reload` or `Space + r`.

## Configuration Structure

```text
glide-config/
├── config.ts
└── README.md
