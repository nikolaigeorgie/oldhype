import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import { Images } from '../../themes';
import styles from './styles';

class NoResults extends PureComponent {
  render() {
    return (
      <View style={styles.noResultsContainer}>
        <Image
          resizeMode="contain"
          style={[styles.noResultsIcon, { marginTop: this.props.marginTop }]}
          source={Images.failedIcon}
        />
        <Text style={styles.noResultsText}>{this.props.noResultsText}</Text>
      </View>
    );
  }
}

NoResults.propTypes = {
  noResultsText: PropTypes.string.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

NoResults.defaultProps = {
  marginTop: 0,
};

export default NoResults;
