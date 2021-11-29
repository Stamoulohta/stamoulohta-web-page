This application provides display and control of android devices connected via USB (or over TCP/IP). It does not require
any root access. It works on GNU/Linux, Windows and macOS.

This came as a part of a free-time project of my own which is the -from scratch- creation of a **media hub** for my car
using a [raspberry-pi][rp] and (fire hazardous) custom circuitry. My search for a ready-made screen mirroring and
controlling software that could be run on a [raspberry-pi][rp] led me to [scrcpy][sc] which was everything I hopped for,
it being light, open source and actively developed, except for the one big problem: mirroring orientation on the client
machine, changed with every orientation change on the server (android) device. This was a no-go, so I created
a [pull request][pl] that adds an option to lock the client window in a specific orientation. Oh, the joys of open
source software and community driven development!

[pl]: https://github.com/Genymobile/scrcpy/pull/1151?target=_blank

[sc]: https://github.com/Genymobile/scrcpy?target=_blank

[rp]: https://www.raspberrypi.org/?target=_blank

[modeline]: # ( vim: set ts=2 sw=2 expandtab wrap linebreak nolist textwidth=0 wrapmargin=0 fileencoding=utf-8: )