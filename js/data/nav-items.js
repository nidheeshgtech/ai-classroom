// -----------------------------------------------------------------------------
// NAV DATA — kept separate from the <app-bottom-nav> component markup so the
// same config can later back a SwiftUI TabView's tag/icon/label without any
// UI code coming along for the ride.
//
// The 4 recurring bottom-nav icons were matched against which screen shows
// each slot as "active" in the Figma file: Home Dashboard → slot 1 active;
// Create Lesson / Teacher Setup / AI Video Generator → slot 2 active;
// Notifications → slot 3 active; Profile → slot 4 active. Resource Library
// has the same icon set present but none marked active, so it is treated as
// a secondary screen reached from Home rather than a 5th tab. Smart Quiz and
// Worksheets are siblings of Create Lesson under the same "create" AI Studio
// umbrella, so they mark this same slot active too.
// -----------------------------------------------------------------------------
export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home', href: 'home.html' },
  { id: 'create', label: 'Create Lesson', icon: 'auto_stories', href: 'create-lesson.html' },
  { id: 'notifications', label: 'Notifications', icon: 'notifications', href: 'notifications.html' },
  { id: 'profile', label: 'Profile', icon: 'person', href: 'profile.html' },
];
