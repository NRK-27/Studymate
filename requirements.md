# StudyMate Requirements

## Audience and goal

StudyMate is for students who need one calm place to begin a focused study session and keep the useful materials from that session organized.

## First-release requirements

1. The app must provide a student-friendly Home dashboard with today’s focus, a visible current goal, quick actions, and recent resources.
2. The Timer must support a countdown, start/pause/resume, reset, and practical presets such as 25, 50, and 90 minutes.
3. The Timer must show a clear session title and completion state without requiring account setup.
4. Notes must support creating, editing, deleting, searching, and showing subject metadata.
5. The Library must distinguish study materials from saved documents and support search/filtering.
6. Students must be able to add a resource record manually and pick a document from the device/web file picker when available.
7. Notes and resource records must persist locally between app launches in the first milestone.
8. The experience must be portrait-first, usable one-handed, and visually consistent with the approved Midnight Scholar direction.
9. The app must use midnight blue surfaces, parchment action emphasis, clear timer digits, and restrained sage completion accents.

## Explicitly deferred

- Authenticated cloud synchronization across devices.
- Authenticated private object upload/download for documents.
- Shared study groups, reminders, subscriptions, and payments.
- Production analytics and push-notification scheduling.

## Delivery constraints

- Keep the fixed Expo/React Native/TypeScript starter and its managed API/Metro ports.
- Native APK/AAB builds are initiated from the Manus Dashboard after the project is checkpointed; do not run EAS/native release builds in the sandbox.
- Before delivery, run TypeScript checks and targeted tests, start both managed preview processes, and save intended work to the canonical main checkpoint.
