// On/off switch per hover effect. Set a flag to false to return that spot to the original look.
export const effects = {
  magneticName: true, // hero name: letters push away from the cursor (components/MagneticText.vue)
  spotlightCards: true, // project channel strips: light follows the cursor
  splitFlapName: true, // project display name flips like a departure board on change
  explodedShot: false, // first case-study screenshot splits into layers on hover
  tiltCards: true, // project channel strips: tilt toward the cursor (mouse only, a few degrees)
} as const
