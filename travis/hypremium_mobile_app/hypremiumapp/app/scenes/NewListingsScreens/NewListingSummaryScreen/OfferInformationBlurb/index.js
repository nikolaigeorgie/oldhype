import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import PropTypes from 'prop-types';
import styles from './styles';
import PayoutAmountText from '../../../../components/Base/Text/PayoutAmountText';

const MINIMUM_FONT_SCALING = ifIphoneX(0.9) || 0.8;
const TEXT_TOP = ifIphoneX('25%') || '14%';

class OfferInformationBlurb extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <Text
          style={styles.informationText}
          numberOfLines={3}
          minimumFontScale={MINIMUM_FONT_SCALING}
          adjustsFontSizeToFit
        >
          By accepting this offer, you are confirming you have the item on hand,
          and will be required to ship it within 48 hours. Your account will be
          negatively flagged otherwise.
        </Text>
        <PayoutAmountText
          payoutAmount={this.props.payoutAmount}
          top={TEXT_TOP}
        />
      </View>
    );
  }
}

OfferInformationBlurb.propTypes = {
  payoutAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
};

export default OfferInformationBlurb;
