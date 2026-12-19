import type { ImageSourcePropType } from 'react-native';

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

/**
 * Exact 20 original images exported directly from Figma (`02 · Biểu tượng & Hình ảnh` / High-Fi).
 * Keyed by the first 12 characters of each Figma `imageHash` in `figma-assets-and-icons.json`.
 */
export const FIGMA_IMAGES: Record<string, ImageSourcePropType> = {
  '6f95614a9994': require('../../assets/images/figma/fig_6f95614a9994.jpg'),
  '232046fb5d3d': require('../../assets/images/figma/fig_232046fb5d3d.jpg'),
  '68cf9a6488d0': require('../../assets/images/figma/fig_68cf9a6488d0.jpg'),
  '74b10ccb84df': require('../../assets/images/figma/fig_74b10ccb84df.jpg'),
  '8c116cef4e75': require('../../assets/images/figma/fig_8c116cef4e75.jpg'),
  '2905bced2cab': require('../../assets/images/figma/fig_2905bced2cab.jpg'),
  '0bf62e100bfa': require('../../assets/images/figma/fig_0bf62e100bfa.jpg'),
  '2cb734bd5a7a': require('../../assets/images/figma/fig_2cb734bd5a7a.jpg'),
  'd9e74754c65f': require('../../assets/images/figma/fig_d9e74754c65f.jpg'),
  'b7ac8f19c355': require('../../assets/images/figma/fig_b7ac8f19c355.jpg'),
  'c1cf433258c6': require('../../assets/images/figma/fig_c1cf433258c6.png'),
  'e2c502d93f1c': require('../../assets/images/figma/fig_e2c502d93f1c.jpg'),
  'e62944fcf555': require('../../assets/images/figma/fig_e62944fcf555.jpg'),
  '771207511227': require('../../assets/images/figma/fig_771207511227.jpg'),
  '5bc458c2d658': require('../../assets/images/figma/fig_5bc458c2d658.jpg'),
  '059d9ac1b100': require('../../assets/images/figma/fig_059d9ac1b100.jpg'),
  '9f74c1e5640f': require('../../assets/images/figma/fig_9f74c1e5640f.jpg'),
  '9ec69295932f': require('../../assets/images/figma/fig_9ec69295932f.jpg'),
  '8e9b9b8482fa': require('../../assets/images/figma/fig_8e9b9b8482fa.jpg'),
  'be9d2740d11b': require('../../assets/images/figma/fig_be9d2740d11b.jpg'),
};
