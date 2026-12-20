# StudyMate Architecture & Design

## Product

StudyMate is a focused student companion for planning study sessions, capturing notes, organizing study materials, and keeping important documents easy to find. The first release is a portrait-first Expo/React Native app with a managed API and database available for the next persistence milestone, while the current interaction layer stores a useful offline-first cache on-device.

## Design Movement

**Midnight Scholar**: a dark academic interface inspired by quiet reading rooms, annotated paper, and precise library catalogues.

### Core Principles

- Calm contrast: midnight surfaces keep attention on the current task; parchment is reserved for actions and progress.
- One-handed clarity: every primary action is reachable from the bottom tabs or a short vertical flow.
- Editorial hierarchy: small overlines, confident section titles, and compact metadata make the app feel like a personal study desk rather than a generic dashboard.
- Progress with purpose: timer, streak, and session states are visible without becoming gamified noise.

### Color Philosophy

Midnight blue creates a stable, low-glare canvas for longer study sessions. Warm parchment highlights give the app a tactile paper reference point for important actions, while muted slate text keeps secondary information quiet. A restrained sage accent marks completed work and healthy momentum.

### Layout Paradigm

A vertical desk layout: a compact masthead, one dominant current-focus card, and short editorial sections separated by breathing room. Content is grouped into stacked cards rather than a dense dashboard grid.

### Signature Elements

- Parchment action pills and progress rings that feel like annotated index cards.
- Hairline dividers and small uppercase labels echoing an archival catalogue.
- Rounded midnight cards with a subtle warm edge for focus states.

### Interaction Philosophy

Every screen has one obvious next action: start a focus session, write a note, or save a resource. Secondary actions remain visible but visually quiet. Completed work shifts toward sage rather than triggering loud celebration.

### Animation

Use short, purposeful transitions: press feedback at 120ms, modal entrance with a gentle fade/slide, and timer progress that updates smoothly once per second. Avoid looping decoration during study.

### Typography System

Use the installed system sans for reliable native rendering, with uppercase letter-spaced labels for metadata and large, warm-white titles for the reading hierarchy. Monospace is reserved for timer digits so the countdown does not visually jump.

### Brand Essence

A quiet command center for students who want their study desk, notes, and resources in one dependable place. **Focused, considered, reassuring.**

### Brand Voice

Headlines sound direct and calm; CTAs are verbs with a clear outcome. Example lines: “Make the next hour count.” and “Keep the useful bits close.”

### Wordmark & Logo

A compact open-book mark with a centered vertical spine and a single star-like focus point above it. The mark should work as a solid parchment shape on midnight backgrounds and remain legible without baked-in rounded corners.

### Signature Brand Color

Warm parchment `#E8D7B5` is StudyMate’s ownable signature: it signals a page worth returning to and makes the primary actions immediately recognizable.

## Technical Architecture

- **Client:** Expo Router, React Native, TypeScript, NativeWind-compatible starter.
- **Navigation:** Bottom tabs for Home, Timer, Notes, and Library.
- **State:** `StudyDataProvider` with AsyncStorage persistence for offline-first notes and resource records; the provider API is intentionally small so it can later be backed by tRPC/Drizzle without changing screens.
- **Backend:** The fixed managed Express/tRPC/Drizzle server remains available. Database tables and authenticated cloud synchronization are a follow-up milestone once the product’s local interaction model is validated.
- **Documents:** Native/web document selection creates a saved resource record with filename, type, size, and local URI. Cloud object upload and authenticated private download should use the managed private storage contract in the next persistence milestone.
- **Build:** The fixed Expo starter supports Web Preview and Expo Go preview. Native APK/AAB builds are started by the owner from the Manus Dashboard after a checkpoint.
