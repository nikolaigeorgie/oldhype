import React, { PureComponent } from 'react';
import { View, Image, Text } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '.././../../themes';
import styles from './styles';

class TotalSoldView extends PureComponent {
  render() {
    const { totalSold } = this.props;
    return (
      <View style={styles.container}>
        <Image style={styles.graph} source={Images.greenGraphIcon} />
        <Text style={styles.soldText} numberOfLines={1}>
          {totalSold} sold
        </Text>
      </View>
    );
  }
}

TotalSoldView.propTypes = {
  totalSold: PropTypes.number.isRequired,
};

export default TotalSoldView;
