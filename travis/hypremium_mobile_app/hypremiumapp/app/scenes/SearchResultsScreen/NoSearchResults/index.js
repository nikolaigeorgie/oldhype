import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import { Images } from '../../../themes';
import styles from './styles';

class NoSearchResults extends Component {
  render() {
    return (
      <View style={styles.noResultsContainer}>
        <Image
          resizeMode="contain"
          style={styles.noResultsIcon}
          source={Images.searchTabUnselectedIcon}
        />
        <Text style={styles.noResultsText}>
          No Results for &quot;
          {this.props.searchText
            ? this.props.searchText
            : this.props.searchQuery}
          &quot;
          {'\n'}
          Please make sure you spelled all of the words
          {'\n'}
          correctly, or use fewer keywords.
        </Text>
      </View>
    );
  }
}

NoSearchResults.propTypes = {
  searchText: PropTypes.string.isRequired,
  searchQuery: PropTypes.string.isRequired,
};

export default NoSearchResults;
