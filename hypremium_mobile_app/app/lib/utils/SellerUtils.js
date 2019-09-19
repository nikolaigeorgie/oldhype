import { Images } from '../../themes';

const TIER_TWO_GOAL = 10;
const TIER_THREE_GOAL = 50;
const TIER_FOUR_GOAL = 200;
const TIER_FIVE_GOAL = 500;

export const getSellerFeeDecimal = (points, fees) => {
  const {
    hyprPercentFee,
    hyprPercentFeeLevel1,
    hyprPercentFeeLevel2,
    hyprPercentFeeLevel3,
    hyprPercentFeeLevel4,
  } = fees;

  if (typeof points !== 'number') {
    return hyprPercentFee;
  }

  if (points < TIER_TWO_GOAL) {
    return hyprPercentFee;
  } else if (points < TIER_THREE_GOAL) {
    return hyprPercentFeeLevel1;
  } else if (points < TIER_FOUR_GOAL) {
    return hyprPercentFeeLevel2;
  } else if (points < TIER_FIVE_GOAL) {
    return hyprPercentFeeLevel3;
  }
  return hyprPercentFeeLevel4;
};

export const TIER_INFO_BLURBS = [
  {
    percent: '9.5%',
    tier: 1,
    text:
      'There are a few requirements you’ll need to meet in order to reach Tier 2 status. Complete a total amount of five sales in order to reach the next level.',
  },
  {
    percent: '9.0%',
    tier: 2,
    text:
      'Tier 2 requires successfully completing 25 sales. This will reduce your commission rate, and unlock some perks.',
  },
  {
    percent: '8.5%',
    tier: 3,
    text:
      'Tier 3 status isn’t easy to accomplish, but it’s worth it. This is an automated process if you meet the standards, you’ll be ranked as a Tier 3 Seller.',
  },
  {
    percent: '8.0%',
    tier: 4,
    text:
      'Tier 4 is an elite level to reach as a seller on our platform. This review proposes a unique method for calculating buyer’s trust in seller’s by using actual data from reputation systems.',
  },
  {
    percent: '7.5%',
    tier: 5,
    text:
      'This predominant group of sellers enjoy a growing number of exclusive benefits, as they continue on providing buyers with an overall excellent experience. Once our team confirms your eligibility, you’ll be ranked as a Tier 5 seller. Please note that this is a manual process - once you meet the following requirements, we will look back on your performance. ',
  },
  {
    percent: '?? %',
    tier: '???',
    text:
      'You have reached the maximum tier. We are always looking for creative ways to increase our seller rewards. Reach out to us via Settings -> Contact Us, and we might be able to increase your benefits.',
  },
];

export const returnTierInInteger = points => {
  if (typeof points !== 'number') {
    return 1;
  }

  if (points < TIER_TWO_GOAL) {
    return 1;
  } else if (points < TIER_THREE_GOAL) {
    return 2;
  } else if (points < TIER_FOUR_GOAL) {
    return 3;
  } else if (points < TIER_FIVE_GOAL) {
    return 4;
  }
  return 5;
};

export const getPointsAfterTiers = points => {
  if (points < TIER_TWO_GOAL) {
    return points;
  } else if (points < TIER_THREE_GOAL) {
    return points - TIER_TWO_GOAL;
  } else if (points < TIER_FOUR_GOAL) {
    return points - TIER_THREE_GOAL;
  } else if (points < TIER_FIVE_GOAL) {
    return points - TIER_FOUR_GOAL;
  }
  return points;
};

export const returnsTierImage = points => {
  if (typeof points !== 'number') {
    return Images.sellerTier1Badge;
  }

  if (points < TIER_TWO_GOAL) {
    return Images.sellerTier1Badge;
  } else if (points < TIER_THREE_GOAL) {
    return Images.sellerTier2Badge;
  } else if (points < TIER_FOUR_GOAL) {
    return Images.sellerTier3Badge;
  } else if (points < TIER_FIVE_GOAL) {
    return Images.sellerTier4Badge;
  }
  return Images.sellerTier5Badge;
};

export const getPointsToNextTier = points => {
  if (typeof points !== 'number') {
    return TIER_TWO_GOAL;
  }

  if (points < TIER_TWO_GOAL) {
    return TIER_TWO_GOAL;
  } else if (points < TIER_THREE_GOAL) {
    return TIER_THREE_GOAL - TIER_TWO_GOAL;
  } else if (points < TIER_FOUR_GOAL) {
    return TIER_FOUR_GOAL - TIER_THREE_GOAL;
  } else if (points < TIER_FIVE_GOAL) {
    return TIER_FIVE_GOAL - TIER_FOUR_GOAL;
  }
  return 500;
};
