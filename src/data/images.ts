// Kho ảnh thực địa đã xác minh (0% AI) — dùng chung cho toàn bộ 50 màn hình

export const IMAGES = {
  mykheAerial: require('../../assets/images/mykhe-aerial.jpg'),
  beachClean: require('../../assets/images/beach-clean.jpg'),
  oceanSunset: require('../../assets/images/ocean-sunset.jpg'),
  oceanCover: require('../../assets/images/ocean-cover.jpg'),
  cleanupTeam: require('../../assets/images/cleanup-team.jpg'),
  cleanupGather: require('../../assets/images/cleanup-gather.jpg'),
  cleanupSort: require('../../assets/images/cleanup-sort.jpg'),
  pollutionBottles: require('../../assets/images/pollution-bottles.jpg'),
  pollutionShore: require('../../assets/images/pollution-shore.jpg'),
  pollutionRocks: require('../../assets/images/pollution-rocks.jpg'),
  avatarAlex: require('../../assets/images/avatar-alex.jpg'),
} as const;

export type ImageKey = keyof typeof IMAGES;
