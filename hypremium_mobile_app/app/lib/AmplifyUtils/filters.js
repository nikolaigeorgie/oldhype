/* Utilities */
export const filterUserAttributes = userAttributes => {
  const {
    username: uuid,
    'custom:onboarding_status': onboardingStatus,
    preferred_username: username,
    name: fullName,
    phone_number: phoneNumber,
    email,
  } = userAttributes;
  return {
    uuid,
    onboardingStatus,
    username,
    fullName,
    phoneNumber,
    email,
  };
};

export const filterUserData = userData => {
  const {
    avatar,
    brand_ids: brandIds,
    clothing_size: clothingSize,
    pant_size: pantSize,
    shoe_size: shoeSize,
    seller_profile: sellerProfile,
    user_settings: settings,
    favorite_ids: favoriteIds,
    default_address_id: defaultAddress,
    full_name: fullName,
    email,
  } = userData;

  return {
    avatar,
    fullName,
    brandIds,
    clothingSize,
    pantSize,
    shoeSize,
    sellerProfile,
    settings,
    email,
    favoriteIds: favoriteIds || [],
    defaultAddress,
  };
};

export const filterSellerProfile = sellerProfile => {
  if (sellerProfile === null) {
    return {};
  }
  const {
    id,
    address_id: addressId,
    state,
    strikes,
    auto_allow: autoAllow,
    unauthenticated_balance: unauthenticatedBalance,
    authenticated_balance: authenticatedBalance,
    refreshed_tokens: refreshedTokens,
    points,
    vacation_mode: vacationMode,
  } = sellerProfile;
  return {
    id,
    addressId,
    refreshedTokens,
    state,
    strikes,
    autoAllow,
    unauthenticatedBalance,
    authenticatedBalance,
    points,
    vacationMode,
  };
};

export const snakeCaseToCamelCase = obj => {
  const oldKeys = Object.keys(obj);
  const newObj = {};
  oldKeys.forEach(key => {
    const camelCaseKey = key.replace(/_\w/g, m => m[1].toUpperCase());
    newObj[camelCaseKey] = obj[key];
  });

  return newObj;
};

export const filterUserSettings = userSettings => {
  if (userSettings === null) {
    return {};
  }

  return snakeCaseToCamelCase(userSettings);
};
