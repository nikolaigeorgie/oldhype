import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import stripe from 'tipsi-stripe';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import AppConfig from '../../../../config/AppConfig';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import {
  deletePayoutMethod,
  refreshPayoutOptions,
} from '../../../../redux/User/SellerProfiles/actions';
import { deleteCard } from '../../../../redux/User/Data/actions';
import { Scaled } from '../../../../themes';
import CreditCardListItemView from './Views';

const ROW_HEIGHT = Scaled.screen.width / 8;
const ANIMATION_DURATION = 450;

class CreditCardListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.animated = new Animated.Value(0);
    stripe.setOptions({
      publishableKey: AppConfig.publishableKey,
      merchantId: AppConfig.merchantId,
    });

    this.MODAL_TIMEOUT = props.isCustomer ? 100 : 300;

    this.creditCardPressed = this.creditCardPressed.bind(this);
    this.deleteCard = this.deleteCard.bind(this);
  }

  componentDidMount() {
    setTimeout(
      () =>
        Animated.timing(this.animated, {
          toValue: 1,
          duration: ANIMATION_DURATION,
        }).start(),
      this.MODAL_TIMEOUT,
    );
  }

  creditCardPressed() {
    const { isInstantPayout } = this.props;
    const {
      brand,
      last_four: lastFour,
      external_account_id: externalAccountId,
      card_id: cardId,
      is_default: isDefault,
    } = this.props.item;

    /*
      cardId for payment
      externalAccountId and isInstantPayout for payout
    */
    this.props.onCardPress({
      brand,
      lastFour,
      externalAccountId,
      isDefault,
      isInstantPayout,
      cardId,
    });
  }

  async deleteCard() {
    const {
      dispatch,
      uuid,
      sellerId,
      item: { external_account_id: externalAccountId, card_id: cardId },
      isCustomer,
    } = this.props;

    try {
      await dispatch(
        isCustomer
          ? deleteCard(cardId, uuid)
          : deletePayoutMethod(sellerId, externalAccountId),
      );

      if (!isCustomer) {
        await dispatch(refreshPayoutOptions(sellerId));
      }

      Animated.timing(this.animated, {
        toValue: 0,
        duration: ANIMATION_DURATION,
      }).start();
    } catch (error) {
      if (error.response.data.error === 'Cannot delete only external account') {
        oneButtonAlert(
          'Unable to delete.',
          'You are unable to delete your default payment method.',
          { text: 'OK', onPress: () => {} },
        );
      }
    }
  }

  render() {
    const { brand, last_four: lastFour } = this.props.item;
    const { isSelected } = this.props;

    return (
      <CreditCardListItemView
        handleDeleteCard={this.deleteCard}
        rowHeight={ROW_HEIGHT}
        animated={this.animated}
        creditCardPressed={this.creditCardPressed}
        brand={brand}
        lastFour={lastFour}
        isSelected={isSelected}
      />
    );
  }
}

CreditCardListItem.propTypes = {
  item: PropTypes.oneOfType([
    PropTypes.shape({
      last_four: PropTypes.string.isRequired,
      brand: PropTypes.string.isRequired,
      external_account_id: PropTypes.string.isRequired,
      is_default: PropTypes.bool.isRequired,
    }),
    PropTypes.shape({
      last_four: PropTypes.string.isRequired,
      brand: PropTypes.string.isRequired,
      card_id: PropTypes.string.isRequired,
      is_default: PropTypes.bool.isRequired,
    }),
  ]).isRequired,
  onCardPress: PropTypes.func.isRequired,
  isInstantPayout: PropTypes.bool.isRequired,
  isSelected: PropTypes.bool.isRequired,
  isCustomer: PropTypes.bool,
};

CreditCardListItem.defaultProps = {
  isCustomer: false,
};

const mapStateToProps = state => ({
  sellerId: state.user.sellerProfile.id,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CreditCardListItem);
