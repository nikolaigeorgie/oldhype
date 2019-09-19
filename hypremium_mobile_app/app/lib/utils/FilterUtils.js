import { updateFilterSelectionStates } from '../../redux/Filter/actions';
import {
  refreshMainProducts,
  resetMainProducts,
} from '../../redux/Inventory/Products/actions';

export const safeFilterReturn = (type, filters, extension = null) => {
  if (filters === undefined || filters === null) return '';

  let filter = filters.filter(item => item.key === type);

  if (extension) {
    filter = filters.filter(item => item.key === type);
  }

  if (filter === undefined || filter === null || !filter.length > 0) {
    return '';
  }
  return extension ? filter[0].values[extension] : filter[0].value;
};

export const PRICE_MAX_CEILING = 100000;
export const PRICE_MIN_FLOOR = 20;

export const filterAvailabilityReturn = (priceFloor, priceCeiling, sizes) => {
  if (priceFloor !== '' || priceCeiling !== '' || sizes.length > 0) {
    return 'available';
  }
  return 'all';
};

export const calculateFilterCountForButton = (
  activeFilters,
  prices,
  categoriesIsVisible,
  brandsIsVisible,
) => {
  let filterCount = 0;
  const categories = categoriesIsVisible ? activeFilters.categories : 0;
  const brands = brandsIsVisible ? activeFilters.brands : 0;

  filterCount +=
    categories +
    brands +
    activeFilters.clothingSizes +
    activeFilters.pantSizes +
    activeFilters.shoeSizes;

  if (prices.priceFloor !== '') {
    filterCount += 1;
  }

  if (prices.priceCeiling !== '') {
    filterCount += 1;
  }

  return filterCount;
};

export const setupFilterStates = (
  dispatch,
  originalBrands,
  originalClothingSizes,
  originalPantSizes,
  originalShoeSizes,
  originalSubcategories,
) => {
  const brands = [];
  if (originalBrands) {
    originalBrands.forEach(brand => {
      const brandInfo = {
        id: brand.id,
        isSelected: false,
        imageUrl: brand.logo_black,
      };

      brands.push(brandInfo);
    });
  }

  const clothingSizes = [];
  if (originalClothingSizes) {
    originalClothingSizes.forEach(clothingSize => {
      clothingSizes.push({
        size: clothingSize.size.toUpperCase(),
        isSelected: false,
      });
    });
  }

  const pantSizes = [];
  if (originalPantSizes) {
    originalPantSizes.forEach(pantSize => {
      pantSizes.push({
        size: pantSize.size.toUpperCase(),
        isSelected: false,
      });
    });
  }

  const shoeSizes = [];
  if (originalShoeSizes) {
    originalShoeSizes.forEach(shoeSize => {
      shoeSizes.push({
        size: shoeSize.size.toUpperCase(),
        isSelected: false,
      });
    });
  }

  let subcategories = [];
  originalSubcategories.forEach(subcategory => {
    subcategories.push({
      itemText: subcategory.name,
      id: subcategory.id,
      isSelected: false,
      categoryId: subcategory.category_id,
    });
  });

  subcategories = subcategories.filter(category => category.itemText);

  dispatch(
    updateFilterSelectionStates({
      brands,
      clothingSizes,
      pantSizes,
      shoeSizes,
      subcategories,
    }),
  );
};

export const formatFilterData = (
  pantSizes,
  clothingSizes,
  shoeSizes,
  subcategories,
  brands,
  priceRange,
) => {
  const selectedPantSizes = pantSizes
    .filter(item => item.isSelected === true)
    .map(item => item.size);
  const selectedClothingSizes = clothingSizes
    .filter(item => item.isSelected === true)
    .map(item => item.size);
  const selectedShoeSizes = shoeSizes
    .filter(item => item.isSelected === true)
    .map(item => item.size);
  const selectedSubcategories = subcategories
    .filter(item => item.isSelected === true)
    .map(item => item.id);
  const selectedBrands = brands
    .filter(item => item.isSelected === true)
    .map(item => item.id);

  const sizeFilter = { key: 'size', values: [''] };
  const brandFilter = { key: 'brand', values: [''] };
  const categoryFilter = { key: 'category', values: [''] };
  const priceFilter = { key: 'price', values: priceRange };

  selectedClothingSizes.forEach(item => sizeFilter.values.push(item));
  selectedPantSizes.forEach(item => sizeFilter.values.push(item));
  selectedShoeSizes.forEach(item => sizeFilter.values.push(item));
  selectedBrands.forEach(item => brandFilter.values.push(item));
  selectedSubcategories.forEach(item => categoryFilter.values.push(item));

  const filters = [brandFilter, categoryFilter, sizeFilter]
    .filter(fltr => fltr.values.length > 0)
    .map(fltr => ({ ...fltr, value: fltr.values.join('+') }));
  filters.push(priceFilter);

  const safePriceFloor = safeFilterReturn('price', filters, 'min');
  const safePriceCeiling = safeFilterReturn('price', filters, 'max');

  const priceFloor = safePriceFloor === PRICE_MIN_FLOOR ? '' : safePriceFloor;
  const priceCeiling =
    safePriceCeiling === PRICE_MAX_CEILING ? '' : safePriceCeiling;
  const filteredSizes = safeFilterReturn('size', filters);
  const availability = filterAvailabilityReturn(
    priceFloor,
    priceCeiling,
    filteredSizes,
  );

  const filteredSubCategories = safeFilterReturn('category', filters);
  const filteredBrands = safeFilterReturn('brand', filters);

  return {
    filteredSubCategories,
    filteredBrands,
    filteredSizes,
    availability,
    priceFloor,
    priceCeiling,
  };
};

export const refreshNewAndMainProducts = async (dispatch, filters) => {
  const updatedFilters = {
    subcategories: filters.filteredSubCategories,
    brands: filters.filteredBrands,
    sizes: filters.filteredSizes,
    availability: filters.availability,
    price_floor: filters.filters.priceFloor,
    price_ceiling: filters.priceCeiling,
  };
  await dispatch(resetMainProducts());
  await Promise.all([
    dispatch(refreshMainProducts(updatedFilters)),
    // dispatch(refreshNewProducts(updatedFilters)),
  ]);
};
