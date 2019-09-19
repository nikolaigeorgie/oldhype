import React, { Component } from 'react';
import { Text, View } from 'react-native';
import connect from 'react-redux/es/connect/connect';
import Swiper from 'react-native-swiper';
import PropTypes from 'prop-types';
import styles from './styles';
import {
  returnTierInInteger,
  TIER_INFO_BLURBS,
} from '../../../../../../lib/utils/SellerUtils';

class SellerTierInfoModalTop extends Component {
  static renderBlurb(index) {
    const tierBlurbInfo = TIER_INFO_BLURBS[index];
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>
            Seller Tier {tierBlurbInfo.tier}
          </Text>
          <Text style={styles.subHeaderText}>{`${
            tierBlurbInfo.percent
          } Commission`}</Text>
        </View>
        <View style={styles.bodyContainer}>
          <Text style={styles.text}>{tierBlurbInfo.text}</Text>
          <Text style={[styles.text, styles.bottomTextMargin]}>
            Don&#x27;t forget each sale you complete is +2 points.
          </Text>
        </View>
      </View>
    );
  }

  render() {
    const sellerTierInInteger = returnTierInInteger(this.props.sellerPoints);
    return (
      <View style={styles.mainContainer}>
        <Swiper
          showsButtons={false}
          loop={false}
          dotColor={styles.inactiveBlackDots.color}
          activeDotColor={styles.activeBlackDots.color}
          dotStyle={styles.dotMargin}
          activeDotStyle={styles.dotMargin}
        >
          {SellerTierInfoModalTop.renderBlurb(sellerTierInInteger - 1)}
          {SellerTierInfoModalTop.renderBlurb(sellerTierInInteger)}
        </Swiper>
      </View>
    );
  }
}

SellerTierInfoModalTop.propTypes = {
  sellerPoints: PropTypes.number.isRequired,
};

const mapStateToProps = state => ({
  sellerPoints: state.user.sellerProfile.points,
});

export default connect(
  mapStateToProps,
  null,
)(SellerTierInfoModalTop);
