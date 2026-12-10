# Carol → AUv3: brief for Claude Code on the Mac

You're picking up **Carol**, a bird synthesiser (this repo). Until now it has been a web app, built on a Raspberry Pi.
Your job is to turn it into an **AUv3 instrument plug-in for iPad (and Mac)**. The owner wants to:

1. install it on their own iPad and play it inside a host (AUM, GarageBand, Logic, Cubasis), then
2. **send a link to other people so they can test it** (TestFlight public link).

## About the owner: read this first
- **They're new to all of this**: Xcode, signing, App Store Connect, TestFlight, plug-ins. Explain each step in plain
  words as you go: what you're doing, why, and what they'll see. When they have to click something themselves (Xcode
  windows, Apple's websites, the iPad), give exact click-by-click steps, one at a time.
- **They have ADHD.** Keep messages short: the verdict or next action first, detail only if asked. Use short numbered
  steps. Don't send walls of text.
- **Make good suggestions.** If there's a better or simpler way, or a trap ahead (cost, review delays, licences,
  naming), say so early, with your recommendation. Don't just list options.
- **Ask before** anything that costs money, can't be undone, or is public: enrolling in the paid programme, creating
  the App Store Connect app record, sending a build to Apple for review, sharing a public link, or pushing to `main`.
- Their iPad is a **13" iPad Pro M4** (about 1376×1032 CSS px in landscape). Their Mac runs Claude Code (you).

## Do it all here, in order. Keep a checklist.
Create `apple/PROGRESS.md` straight away. Keep it up to date: milestones, what's done, what's next, decisions made,
and anything the owner must do by hand. If this session ends, a new one reads it and carries on.
Work on a git branch **`auv3`** (never commit straight to `main`). Commit after every milestone with a plain message.
**Don't add "Co-Authored-By" or any Claude attribution lines to commits**: the owner had them removed from the history.

### M0: check the setup (fix what you can, guide the rest)
- Xcode installed and opened once (`xcode-select -p`, `xcodebuild -version`). If it's missing, tell them to install
  it from the App Store, then wait for them.
- Rust: install rustup if it's missing, then
  `rustup target add aarch64-apple-ios aarch64-apple-ios-sim aarch64-apple-darwin x86_64-apple-darwin`.
- Apple ID added in Xcode → Settings → Accounts (a **free** Apple ID is enough up to M4).
- iPad: plugged in, trusted, **Developer Mode** on (Settings → Privacy & Security), visible in `xcrun devicectl list devices`.
- Give the owner a short plan (the milestones below) before starting M1.

### M1: the Rust engine as a native library
- Read `engine/` first. `engine/core` is the DSP: the syrinx/vocal-tract physical model (`engine.rs`, `model.rs`,
  `dsp.rs`) and the reverb (`verb.rs`, already ported from the web app). `engine/wasm/src/lib.rs` is how the web app
  drives it, through a plain C ABI. Copy that pattern.
- Add a crate `engine/ffi` (`staticlib`) with a C API and a header (hand-written or cbindgen). Make it
  **instance-based**: no globals, so each plug-in instance has its own engine.
- On the render thread: no allocation, no locks, no I/O.
- Build an **XCFramework** for iOS device, the iOS simulator and macOS, with a script (`apple/build-rust.sh`) that
  Xcode runs as a build phase.
- Prove it works: a tiny command-line test on the Mac that loads one bird preset (`web/presets/*.json`), plays a note
  and writes a WAV. Listen to it and check it isn't silent or clipped.

### M2: a plug-in that makes sound (first time on the iPad)
- An Xcode project in `apple/`: a **container app** plus an **Audio Unit extension**, type `aumu` (instrument). Start
  from Xcode's "Audio Unit Extension App" template.
- Choose a 4-character subtype and manufacturer code, with at least one capital letter (Apple reserves all-lowercase).
  Suggest the codes and bundle IDs and let the owner confirm them.
- The render block calls the Rust engine. MIDI note on/off, pitch bend and CC come from the render events.
- Bundle the bird presets (`web/presets/`, `web/bodies.json`). For now there's a simple native picker for the bird.
- Check it on the Mac with `auval -v aumu <subtype> <manu>`. Then run it on the iPad and walk the owner through
  loading it in a host (AUM is the best test host; GarageBand works too).

### M3: Carol's own screen inside the plug-in
- The UI is the web app in `web/` (static ES modules, no build step; `tools/stamp.py` adds cache-busting hashes).
  Show it in a **WKWebView** inside the AU's view, loaded from files bundled in the app.
- Add a **plug-in mode** to the web app, e.g. `?host=auv3`. In that mode the web page makes **no sound**: no
  AudioContext. `web/js/audio.js` sends notes and parameters to native code through `webkit.messageHandlers`, and
  native code sends parameter changes, the playing state and the scope data (for the drawings) back.
- **Without that flag, the web app must behave exactly as it does now.** It's live at https://jorch-wav.github.io/carol/
  and runs on the owner's Raspberry Pi. Anything under `html.pi` (the Pi's layout) must not change at all.
- Size the plug-in view sensibly for AUM's and GarageBand's plug-in windows. Its layout must work at small sizes too.

### M4: a proper plug-in (automation, saving, presets)
- `web/js/params.js` already gives every control a fixed ID and a stable 32-bit address (`Params.addr(id)`, FNV-1a).
  Build the **AUParameterTree** from that same list, so host automation and MIDI learn line up with the web app.
- Save and restore the whole state (`fullState`) using the web app's `carol-state` JSON (`getState`/`setState` in
  `web/js/main.js`).
- Make the factory birds show up as the AU's factory presets.

### Sound parity: what still runs only in the browser
The web app's effects are Web Audio graphs in JavaScript. The plug-in needs them in Rust, so that it sounds the same:
- **FX** (`web/js/fx.js`): filter → dry + tempo-synced delay + reverb (the reverb is already `verb.rs`) → limiter.
  Port this for M2–M4.
- **SCENE mode** (`web/js/scene.js`, `xypad.js`, the `carol-grain` / `carol-comb` processors in `web/js/worklet.js`):
  a flock of birds plus ambience, grains, comb, echo and tone. This is bigger. Suggest whether the first test build
  should be BIRD + MORPH only, with SCENE added later. (That is my recommendation.)
- Check each port against the JS original, the way `verb.rs` was checked: render the same input through both and
  compare. The reverb matched to −134 dB.

### M5: testers via a link (TestFlight)
- First explain the facts to the owner: a public TestFlight link needs the **Apple Developer Program ($99/year)**.
  Enrolment can take a day or two, so **suggest they start it early** (around M2). Without it, the app only runs on
  their own devices, and with a free Apple ID it stops working after 7 days until it's reinstalled from Xcode.
- Then guide them through:
  - the App Store Connect app record,
  - the app icon (`icon.svg` in the repo),
  - the privacy answers (the app collects no data),
  - `ITSAppUsesNonExemptEncryption = NO`,
  - Archive → upload,
  - an **external testing group**: the first build needs a short Beta App Review,
  - turning on the **public link**,
  - what testers install (the TestFlight app) and how they load Carol in their host.
- **Licences, before anything goes to other people.** The bird presets are derived from xeno-canto recordings under
  **CC BY-NC-SA**, so Carol must stay **free and non-commercial**, with credits shown (see the README's Licences
  section). Also check the bird plates and the fonts in `web/fonts/` allow being bundled in an app. Flag any problem
  and suggest a fix.
- Suggest a name check too ("Carol" may clash on the App Store; a subtitle like "Carol: bird synthesiser" may help).

## Good to know
- The repo's `README.md` explains the whole project: the fitting pipeline, the engine build, the licences.
- The web app's global is `window.carol`. Its key files: `main.js` (app), `audio.js` (audio start, worklet),
  `worklet.js` (audio-thread processors), `params.js` (control registry), `midi.js` (MIDI + learn).
- `tools/publish.sh` publishes the web app (`main` plus GitHub Pages). **Don't run it**: the owner publishes from the Pi.
- The owner keeps working on the web app from the Pi, on `main`. Merge `main` into `auv3` now and then, and before
  each milestone.
- At the end of each milestone: a two-line summary for the owner, what they can try, and the single next step.

Start with M0 now.
