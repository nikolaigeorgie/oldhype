import React, { PureComponent } from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes/index';
import styles from './styles';

class SellerNavBarView extends PureComponent {
  render() {
    const { showBackArrow, rightImage, onNavigateBack } = this.props;

    return (
      <View style={styles.container}>
        <View style={styles.hypremiumContainer}>
          {showBackArrow && (
            <TouchableOpacity
              onPress={onNavigateBack}
              hitSlop={{ top: 10, left: 15, bottom: 10, right: 80 }}
              style={styles.backContainer}
            >
              <Image
                source={Images.backArrowIcon}
                style={styles.backArrow}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
          <Text style={styles.hypremiumLogo}>Hypremium.</Text>
        </View>
        <Image
          style={styles.stripeBadge}
          source={rightImage}
          resizeMode="contain"
        />
      </View>
    );
  }
}

SellerNavBarView.propTypes = {
  showBackArrow: PropTypes.bool.isRequired,
  rightImage: PropTypes.number.isRequired,
  onNavigateBack: PropTypes.func.isRequired,
};

export default SellerNavBarView;
