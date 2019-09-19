import React, { Component } from 'react';
import PropTypes from 'prop-types';
import SearchBarView from './Views';
import Scaled from '../../../themes/Scaled';

class SearchBar extends Component {
  render() {
    const {
      placeholder,
      handleOnChangeText,
      animatedValue,
      searchText,
      clearText,
      animateSearchBar,
      searchForProduct,
      dropSearchBar,
    } = this.props;

    const shift = {
      transform: [
        {
          translateX: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -(Scaled.screen.width * 0.06)],
          }),
        },
      ],
    };

    const translate = {
      transform: [
        {
          translateY: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -Scaled.screen.height * 0.015],
            extrapolate: 'clamp',
          }),
        },
      ],
    };

    return (
      <SearchBarView
        shift={shift}
        translate={translate}
        animatedValue={animatedValue}
        handleOnChangeText={handleOnChangeText}
        searchText={searchText}
        animateSearchBar={animateSearchBar}
        clearText={clearText}
        dropSearchBar={dropSearchBar}
        searchForProduct={searchForProduct}
        placeholder={placeholder}
      />
    );
  }
}

SearchBar.propTypes = {
  placeholder: PropTypes.string.isRequired,
  dropSearchBar: PropTypes.func.isRequired,
  animatedValue: PropTypes.shape({ _value: PropTypes.number.isRequired })
    .isRequired,
  animateSearchBar: PropTypes.func.isRequired,
  handleOnChangeText: PropTypes.func.isRequired,
  searchText: PropTypes.string.isRequired,
  clearText: PropTypes.func.isRequired,
  searchForProduct: PropTypes.func.isRequired,
};

export default SearchBar;
