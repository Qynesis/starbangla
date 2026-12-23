import type { Guide, GuideId } from '../types'

/** General "Good to know" advice, shared by every product of the same kind. */
export const guides: Record<GuideId, Guide> = {
  coil: {
    use: [
      'Separate the coils gently',
      'Set one on its stand, over a plate that will not burn',
      'Light the tip, then blow out the flame so it smoulders',
    ],
    care: [
      'Keep the pack dry and closed',
      'Keep away from children, food and bedding',
      'Use in a room with moving air',
    ],
  },
  wash: {
    use: [
      'Dissolve the powder in water first',
      'Soak, then wash and rinse well',
      'Test new colours on a hidden spot',
    ],
    care: ['Close the pack after use', 'Keep dry and away from children'],
  },
  fan: {
    use: ['Stand it on a flat, steady surface', 'Keep the guard on while it runs'],
    care: ['Unplug before cleaning', 'Wipe dust off with a dry cloth'],
  },
  oil: {
    use: [
      'Match the grade to the vehicle’s manual',
      'Fill to the level mark, not above it',
      'Take used oil to a workshop',
    ],
    care: ['Store upright with the cap closed', 'Keep away from heat and flame'],
  },
  hair: {
    use: ['Wet the hair and work into a lather', 'Rinse well with clean water'],
    care: ['Keep out of the eyes', 'Store away from direct sun'],
  },
  cond: {
    use: ['Shampoo first, then smooth through the lengths', 'Leave for a moment, then rinse'],
    care: ['Keep out of the eyes', 'Close the bottle after use'],
  },
  hoil: {
    use: ['Massage a little into the scalp and lengths', 'Leave in, then wash with shampoo'],
    care: ['Close the cap tightly', 'Keep out of the eyes'],
  },
  body: {
    use: ['Smooth over the skin after a shower', 'Let it sink in before dressing'],
    care: ['Wipe spills, as oil makes floors slippery', 'Store away from direct sun'],
  },
  mouth: {
    use: ['Rinse, then spit out', 'Follow the amount on the label'],
    care: ['Do not swallow', 'Keep away from young children'],
  },
  paste: {
    use: ['Brush twice a day', 'Spit out after brushing'],
    care: ['Close the cap after use', 'Help young children with the amount'],
  },
  spray: {
    use: ['Shake, then spray from a short distance', 'Use in a room with moving air'],
    care: ['Keep away from flame and heat', 'Do not pierce the can'],
  },
  face: {
    use: ['Wet the face and massage gently', 'Rinse with clean water'],
    care: ['Keep out of the eyes', 'Close the tube after use'],
  },
  candy: {
    use: [
      'Unwrap one piece at a time',
      'Not for children under 3, who can choke',
      'Watch young children while they eat',
    ],
    care: ['Keep the pack closed', 'Store cool and dry'],
  },
  oats: {
    use: ['Cook or soak with milk or water', 'Add fruit or nuts to taste'],
    care: ['Reseal the pouch after opening', 'Store cool and dry'],
  },
  honey: {
    use: ['Stir into tea or spread on bread', 'Never give honey to a baby under 1 year'],
    care: ['Close the lid tightly', 'Keep at room temperature'],
  },
}
