
// ========================================
// GLIDE BROWSER CONFIG
// Qutebrowser / Vim-style keybindings
// ========================================

// ---- GENERAL OPTIONS ----

glide.g.mapleader = " ";

// ========================================
// URL NAVIGATION & SEARCH
// ========================================

function resolve_url(input: string): string | null {
  const value = input.trim();

  if (!value) return null;

  if (/^(https?|about|file|chrome|resource):/i.test(value)) {
    return value;
  }

  if (
    /^(localhost|127(?:\.\d{1,3}){3})(:\d+)?(?:\/|$)/i.test(value) ||
    /^[\w-]+(\.[\w-]+)+(?:[:/].*)?$/.test(value)
  ) {
    return `https://${value}`;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(value)}`;
}

function open_search(tab_id: number, new_tab: boolean, initial_input = "") {
  glide.commandline.show({
    title: new_tab ? "Opens in new tab" : "Edit current tab",
    input: initial_input,
    options: [
      {
        label: "Search or open a URL",
        matches: () => true,
        async execute({ input }) {
          const url = resolve_url(input);
          if (!url) return;

          if (new_tab) {
            await browser.tabs.create({
              url,
              active: true,
            });
          } else {
            await browser.tabs.update(tab_id, {
              url,
            });
          }
        },
      },
    ],
  });
}

glide.keymaps.set("normal", "o", ({ tab_id }) => {
  open_search(tab_id, false, glide.ctx.url.href);
});

glide.keymaps.set("normal", "<S-o>", ({ tab_id }) => {
  open_search(tab_id, true);
});

// ========================================
// LINK HINTS
// ========================================

glide.keymaps.set("normal", "f", () => {
   glide.hints.show();
});

// ========================================
// TAB MANAGEMENT
// ========================================

glide.keymaps.set("normal", "J", "tab_next");
glide.keymaps.set("normal", "K", "tab_prev");
glide.keymaps.set("normal", "d", "tab_close");
glide.keymaps.set("normal", "u", "tab_reopen");

// ========================================
// HISTORY
// ========================================

glide.keymaps.set("normal", "H", "back");
glide.keymaps.set("normal", "L", "forward");

// ========================================
// VIM SCROLLING
// ========================================

glide.keymaps.set("normal", "gg", "scroll_top");
glide.keymaps.set("normal", "G", "scroll_bottom");

// ---- HALF-PAGE SCROLLING ----

glide.keymaps.set("normal", "<C-d>", "scroll_half_page_down");
glide.keymaps.set("normal", "<C-u>", "scroll_half_page_up");

// ========================================
// COMMAND LINE
// ========================================

glide.keymaps.set("normal", ":", "commandline_show");

// ========================================
// TAB SEARCH
// ========================================

glide.keymaps.set("normal", "<leader>t", "tab_new");

// ========================================
// CONFIG RELOAD
// ========================================

glide.keymaps.set("normal", "<leader>r", "config_reload");

// ========================================
// TOOLBAR AUTO-HIDE
// Keep tabs visible, hide navigation row
// ========================================

glide.styles.add(css`
   :root {
       --uc-navbar-transform: -40px;
       --uc-autohide-toolbar-duration: 200ms;
   }

   :root[uidensity='compact'] {
       --uc-navbar-transform: -34px;
   }

   /* Preserve tab bar visibility */
   #navigator-toolbox > div {
       display: contents;
   }

   #TabsToolbar {
       position: relative;
       z-index: 10002 !important;
       transform: none !important;
       opacity: 1 !important;
   }

   /* Disable hover reveal */
   #navigator-toolbox::before {
       display: none !important;
   }

   /* Browser UI stacking */
   #navigator-toolbox,
   #sidebar-box,
   #sidebar-main,
   #sidebar-splitter,
   #tabbrowser-tabbox {
       z-index: auto !important;
   }

   /* Hide navigation toolbar */
   #nav-bar {
       position: relative;
       z-index: 10001 !important;
       transform: translateY(var(--uc-navbar-transform)) !important;
       opacity: 0 !important;
       pointer-events: none !important;
       transition:
           transform var(--uc-autohide-toolbar-duration) ease,
           opacity var(--uc-autohide-toolbar-duration) ease !important;
       transition-delay: 0ms !important;
   }

   /* Remove empty navigation row space */
   :root:not([chromehidden~='toolbar']) > body > #browser {
       margin-top: var(--uc-navbar-transform) !important;
   }

   /* Show toolbar when URL is focused */
   #navigator-toolbox:has(#urlbar[focused]) #nav-bar {
       transform: translateY(0) !important;
       opacity: 1 !important;
       pointer-events: auto !important;
       transition-delay: 0ms !important;
   }

   /* Hide URL popup by default */
   :root #urlbar[popover] {
       opacity: 0 !important;
       pointer-events: none !important;
       transform: translateY(var(--uc-navbar-transform)) !important;
       transition:
           transform var(--uc-autohide-toolbar-duration) ease,
           opacity var(--uc-autohide-toolbar-duration) ease !important;
   }

   /* Show URL popup when focused or open */
   #urlbar-container > #urlbar[popover]:is([focused], [open]) {
       opacity: 1 !important;
       pointer-events: auto !important;
       transform: translateY(0) !important;
       transition-delay: 0ms !important;
   }

   /* Reveal navigation toolbar during URL editing */
   #navigator-toolbox:has(#urlbar[focused]) > #nav-bar {
       transform: translateY(0) !important;
       opacity: 1 !important;
       pointer-events: auto !important;
   }

   /* Keep toolbar accessible in customization mode */
   :root[customizing] #nav-bar {
       transform: none !important;
       opacity: 1 !important;
       pointer-events: auto !important;
   }

   /* Fullscreen support */
   @media -moz-pref('browser.fullscreen.autohide') {
       :root[sizemode='fullscreen'] > body > #browser {
           margin-top: revert !important;
       }
   }
`);

// ========================================
// CLIPBOARD NAVIGATION
// ========================================

// p = Open clipboard URL in current tab
glide.keymaps.set("normal", "p", async () => {
   const url = (await navigator.clipboard.readText()).trim();

   if (!url) return;

   const tab = await glide.tabs.active();
   await browser.tabs.update(tab.id, { url });
});

// P = Open clipboard URL in new tab
glide.keymaps.set("normal", "P", async () => {
   const url = (await navigator.clipboard.readText()).trim();

   if (!url) return;

   await browser.tabs.create({ url });
});

// yy = Copy current URL
glide.keymaps.set("normal", "yy", "url_yank");

// yt = Copy current page title
glide.keymaps.set("normal", "yt", async () => {
   const tab = await glide.tabs.active();

   if (tab.title) {
       await navigator.clipboard.writeText(tab.title);
   }
});

// ========================================
// FIREFOX COMMANDS
// ========================================

// Helper: open Firefox internal pages in a new tab
function firefox_page(name: string, url: string, description: string) {
   glide.excmds.create(
       {
           name,
           description,
       },
       async () => {
           await browser.tabs.create({
               url,
               active: true,
           });
       },
   );
}

// ---- SETTINGS ----

firefox_page(
   "settings",
   "about:preferences",
   "Open Firefox settings",
);

firefox_page(
   "privacy",
   "about:preferences#privacy",
   "Privacy and security settings",
);

firefox_page(
   "search",
   "about:preferences#search",
   "Search engine settings",
);

// ---- LIBRARY ----

firefox_page(
   "bookmarks",
   "chrome://browser/content/places/places.xhtml?type=bookmarks",
   "Open bookmarks library",
);

firefox_page(
   "history",
   "chrome://browser/content/places/places.xhtml",
   "Open browsing history library",
);

firefox_page(
   "downloads",
   "about:downloads",
   "Open downloads",
);

// ---- PASSWORDS ----

firefox_page(
   "passwords",
   "about:logins",
   "Open saved passwords",
);

// ---- EXTENSIONS & THEMES ----

firefox_page(
   "extensions",
   "about:addons",
   "Manage extensions and add-ons",
);

firefox_page(
   "themes",
   "about:addons",
   "Manage themes and add-ons",
);

// ---- ADVANCED ----

firefox_page(
   "config",
   "about:config",
   "Advanced Firefox configuration",
);

firefox_page(
   "support",
   "about:support",
   "Firefox troubleshooting information",
);

firefox_page(
   "about",
   "about:",
   "Firefox information",
);

// ---- SYNC ----

firefox_page(
   "sync",
   "about:preferences#sync",
   "Firefox Sync settings",
);

// ---- NEW TAB / HOME ----

firefox_page(
   "home",
   "about:home",
   "Open Firefox home",
);

firefox_page(
   "newtab",
   "about:newtab",
   "Open new tab page",
);
