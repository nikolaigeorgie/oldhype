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
  };
};

export const filterUserSettings = userSettings => {
  if (userSettings === null) {
    return {};
  }
  const {
    id,
    email_order_status: emailOrderStatus,
    email_seller_status: emailSellerStatus,
    email_wishlist_status: emailWishlistStatus,
    push_enabled: pushEnabled,
    push_order_status: pushOrderStatus,
    push_seller_status: pushSellerStatus,
    push_wishlist_status: pushWishlistStatus,
  } = userSettings;
  return {
    id,
    emailOrderStatus,
    emailSellerStatus,
    emailWishlistStatus,
    pushEnabled,
    pushOrderStatus,
    pushSellerStatus,
    pushWishlistStatus,
  };
};
