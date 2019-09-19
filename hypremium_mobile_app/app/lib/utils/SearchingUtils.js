import uuid from 'uuid';
import { AsyncStorage } from 'react-native';

const ASYNC_RECENT_KEY = 'recentSearches';

// Returns array of matching brands to strings in set
const brandsInSet = (setOfStrings, brands) => {
  const brandMatches = [];

  brands.forEach(brand => {
    const lowerCasedBrand = brand.toLowerCase();
    if (setOfStrings.has(lowerCasedBrand)) {
      brandMatches.push(brand);
    }
  });

  return brandMatches;
};

// Returns array of matching categories to strings in set
const categoriesInSet = (setOfStrings, categories) => {
  const categoryMatches = [];

  categories.forEach(category => {
    const lowerCasedCategory = category.toLowerCase();
    if (setOfStrings.has(lowerCasedCategory)) {
      categoryMatches.push(category);
    }
  });

  return categoryMatches;
};

// returns array of all categories, subcategories
const categoriesArray = categoryObject => {
  const categories = [];
  categoryObject.forEach(category => {
    categories.push(category.name.toLowerCase());
    category.subcategories.forEach(subcategory => {
      categories.push(subcategory.name.toLowerCase());
    });
  });

  return categories;
};

const removeDuplicates = (recentSearches, query) => {
  const matchingResults = recentSearches.filter(
    recentSearch => recentSearch.query.toLowerCase() !== query.toLowerCase(),
  );
  return matchingResults;
};

// Saves search to async storage
export const saveSearchQuery = async (query, brands, categories) => {
  const recentSearches =
    JSON.parse(await AsyncStorage.getItem(ASYNC_RECENT_KEY)) || [];

  const brandNames = brands.map(brand => brand.name);
  const categoryNames = categoriesArray(categories);

  const searchWordSet = new Set(
    query
      .toLowerCase()
      .trim()
      .split(' '),
  );

  const newSearch = {
    id: uuid.v1(),
    hasBrand: false,
    hasCategory: false,
    brand: null,
    category: null,
    image: null,
    query: query.trim(),
  };

  // if query has 1 brand, set hasBrand, brand, and image
  const matchingBrands = brandsInSet(searchWordSet, brandNames);
  if (matchingBrands.length === 1) {
    const [matchingBrand] = matchingBrands;
    const matchingBrandImage = brands
      .filter(brand => brand.name === matchingBrand)
      .map(brand => brand.logo_badge)[0];

    newSearch.hasBrand = true;
    newSearch.brand = matchingBrand;
    newSearch.image = matchingBrandImage;
  }

  // if query has 1 category, set category and hasCategory
  const matchingCategories = categoriesInSet(searchWordSet, categoryNames);
  if (matchingCategories.length === 1) {
    const [matchingCategory] = matchingCategories;
    newSearch.hasCategory = true;
    newSearch.category = matchingCategory;
  }

  const results = removeDuplicates(recentSearches, newSearch.query);
  results.unshift(newSearch);
  await AsyncStorage.setItem(
    ASYNC_RECENT_KEY,
    JSON.stringify(results.slice(0, 15)),
  );
};

// deletes search from async storage
export const deleteSearchEntry = async id => {
  const recentSearches =
    JSON.parse(await AsyncStorage.getItem(ASYNC_RECENT_KEY)) || [];
  const prunedSearchResults = recentSearches.filter(
    recentSearch => recentSearch.id !== id,
  );
  await AsyncStorage.setItem(
    ASYNC_RECENT_KEY,
    JSON.stringify(prunedSearchResults),
  );
};

// retrieves searches from async storage
export const retrieveRecentSearches = async () => {
  try {
    const recentSearches = await AsyncStorage.getItem(ASYNC_RECENT_KEY);
    return recentSearches.length > 0 ? JSON.parse(recentSearches) : [];
  } catch (e) {
    return [];
  }
};
