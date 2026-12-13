---
translationOf: noir-lock
summary: "A Wayland session locker in Rust that survives a shell crash and unlocks only after PAM accepts the password."
problem: >-
  When the desktop shell crashes or restarts, the lock screen that ships with
  it goes away and the session is exposed. swaylock and hyprlock survive that,
  but they need layouts and widgets to configure and do not fit a minimal,
  dark desktop. I wanted my own lock screen with just a clock, date, photo,
  name, and the password field.
decisions: >-
  I used Rust, GTK 4, and the ext-session-lock-v1 protocol, so the compositor
  keeps the session locked even if the process dies. The only way to unlock is
  PAM accepting the password. A bad config or a missing image never prevents
  the lock. An observer (--watch) locks on loginctl lock-session and before
  suspend.
outcome: >-
  The alpha is available on [GitHub](https://github.com/noir-desktop/noir-lock)
  under the [MIT license](https://github.com/noir-desktop/noir-lock/blob/main/LICENSE),
  tested on Umbriel and Niri.
imageAlts:
  - "Lock screen with a blurred wallpaper, large clock, date, avatar, name, and password field"
---
