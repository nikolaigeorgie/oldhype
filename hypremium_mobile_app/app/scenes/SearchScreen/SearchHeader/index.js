import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, Text, View } from 'react-native';
import SearchFilterManager from './SearchFilterManager';
import styles from './styles';

class SearchHeader extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          {
            top: this.props.searchNavTop,
          },
          styles.container,
        ]}
      >
        <View style={styles.searchBarTopStatic}>
          <Text style={styles.searchBarTopStaticText}>Hypremium.</Text>
          <View style={styles.filterContainer}>
            {!this.props.hideFilter && (
              <SearchFilterManager
                applyFilter={this.props.applyFilter}
                brandsIsVisible
                categoriesIsVisible
              />
            )}
          </View>
        </View>
      </Animated.View>
    );
  }
}

SearchHeader.defaultProps = {
  hideFilter: false,
  applyFilter: () => {},
};

SearchHeader.propTypes = {
  hideFilter: PropTypes.bool,
  searchNavTop: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  applyFilter: PropTypes.func,
};

export default SearchHeader;
