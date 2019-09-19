import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Keyboard, LayoutAnimation } from 'react-native';
import FilterModal from '../../../FilterModal';
import FilterButton from '../../../../components/Base/Buttons/FilterButton';

const REMOVE_ANIMATION_DELAY = 500;
const KEYBOARD_DISMISS_TIMEOUT = 200;

class SearchFilterManager extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      filterModalIsVisible: false,
      keyboardShowing: false,
    };

    this.cancelFilterModal = this.cancelFilterModal.bind(this);
    this.clearFilterModal = this.clearFilterModal.bind(this);
    this.applyFilter = this.applyFilter.bind(this);
    this.keyboardDidShow = this.keyboardDidShow.bind(this);
    this.keyboardDidHide = this.keyboardDidHide.bind(this);
    this.filterButtonOnPress = this.filterButtonOnPress.bind(this);
  }

  componentDidMount() {
    this.keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      this.keyboardDidShow,
    );
    this.keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      this.keyboardDidHide,
    );
  }

  componentWillUnmount() {
    this.keyboardDidShowListener.remove();
    this.keyboardDidHideListener.remove();
  }

  keyboardDidShow() {
    this.setState({ keyboardShowing: true });
  }

  keyboardDidHide() {
    this.setState({ keyboardShowing: false });
  }

  cancelFilterModal() {
    this.setState({ filterModalIsVisible: false });
    setTimeout(() => {
      LayoutAnimation.configureNext(null);
    }, REMOVE_ANIMATION_DELAY);
  }

  clearFilterModal() {
    this.retrieveUserFeed();
  }

  async retrieveUserFeed() {
    const sizeFilter = { key: 'size', values: [''] };
    const brandFilter = { key: 'brand', values: [''] };
    const categoryFilter = { key: 'category', values: [''] };
    const priceFilter = { key: 'price', values: { max: 10000, min: 20 } };

    const filters = [brandFilter, categoryFilter, sizeFilter]
      .filter(fltr => fltr.values.length > 0)
      .map(fltr => ({ ...fltr, value: fltr.values.join('+') }));

    await filters.push(priceFilter);

    this.setState({ filterModalIsVisible: false });
    return this.props.applyFilter(filters);
  }

  async applyFilter(
    categories,
    brands,
    clothingSize,
    pantSize,
    shoeSize,
    prices,
  ) {
    // Apparently this design requires just a list of filters for any size
    // and then brand ids, but the price is done locally.
    const sizeFilter = { key: 'size', values: [''] };
    const brandFilter = { key: 'brand', values: [''] };
    const categoryFilter = { key: 'category', values: [''] };
    const priceFilter = { key: 'price', values: prices };

    clothingSize.forEach(item => sizeFilter.values.push(item));
    pantSize.forEach(item => sizeFilter.values.push(item));
    shoeSize.forEach(item => sizeFilter.values.push(item));
    brands.forEach(item => brandFilter.values.push(item));
    categories.forEach(item => categoryFilter.values.push(item));

    const filters = [brandFilter, categoryFilter, sizeFilter]
      .filter(fltr => fltr.values.length > 0)
      .map(fltr => ({ ...fltr, value: fltr.values.join('+') }));

    await filters.push(priceFilter);
    this.setState({ filterModalIsVisible: false });
    return this.props.applyFilter(filters);
  }

  filterButtonOnPress() {
    if (this.state.keyboardShowing) {
      Keyboard.dismiss();
      setTimeout(() => {
        this.setState({ filterModalIsVisible: true });
      }, KEYBOARD_DISMISS_TIMEOUT);
    } else {
      this.setState({ filterModalIsVisible: true });
    }
  }

  render() {
    return (
      <View>
        <FilterButton onPress={this.filterButtonOnPress} />

        <FilterModal
          onCancel={this.cancelFilterModal}
          onClear={this.clearFilterModal}
          modalVisibility={this.state.filterModalIsVisible}
          brandsIsVisible={this.props.brandsIsVisible}
          categoriesIsVisible={this.props.categoriesIsVisible}
          applyFilter={this.applyFilter}
        />
      </View>
    );
  }
}

SearchFilterManager.propTypes = {
  applyFilter: PropTypes.func.isRequired,
  brandsIsVisible: PropTypes.bool.isRequired,
  categoriesIsVisible: PropTypes.bool.isRequired,
};

export default SearchFilterManager;
