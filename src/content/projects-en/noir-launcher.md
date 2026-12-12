---
translationOf: noir-launcher
summary: "One Wayland shortcut to open apps, do quick math, copy emoji, and run scripts from my dotfiles."
problem: >-
  I opened apps with a shortcut but still had to switch to the terminal to do
  quick math or run scripts from my dotfiles. I wanted to do all of that from
  the same search box using the keyboard.
decisions: >-
  I used Rust, GTK 4, and layer-shell to open the window over the desktop. The
  process stays in the background, and the shortcut toggles the window via
  D-Bus. Scripts declare their title and category in header comments. When a
  script is configured to show its output in the window, the launcher displays
  the result there, ready to copy.
outcome: >-
  The alpha is available on [GitHub](https://github.com/nandomoreirame/noir-launcher)
  under the [MIT license](https://github.com/nandomoreirame/noir-launcher/blob/main/LICENSE).
  CachyOS with Umbriel is the supported setup.
imageAlts:
  - "Search for spot with Spotify selected at the top of the app list"
  - "Calculator showing 38 as the result of 22+32/2"
  - "Emoji picker with the face with rolling eyes selected in the results"
  - "Translation script showing the Portuguese text above the Copy result option"
---
