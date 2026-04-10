export const levelThresholds = [0, 100, 220, 380, 580, 820, 1100, 1420, 1780, 2180, 2620, 3100, 3650, 4250];

export function calculateLevel(xp) {
  let level = 1;
  for (let i = 1; i < levelThresholds.length; i += 1) {
    if (xp >= levelThresholds[i]) level = i + 1;
  }
  return level;
}

export function getNextLevelXp(level) {
  return levelThresholds[Math.min(level, levelThresholds.length - 1)] || levelThresholds[levelThresholds.length - 1];
}
