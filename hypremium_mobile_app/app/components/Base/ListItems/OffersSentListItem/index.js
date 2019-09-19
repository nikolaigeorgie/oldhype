import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { ActionSheetIOS } from 'react-native';
import { connect } from 'react-redux';
import OffersSentListItemView from './Views';
import { deleteOffer } from '../../../../redux/Inventory/Offers/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { monthDateAndYearFormatter } from '../../../../lib/utils/DateFormatter';
import { humanizeSize } from '../../../../lib/utils/ListingUtils';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class OffersSentListItem extends Component {
  constructor(props) {
    super(props);

    this.onPress = this.onPress.bind(this);
    this.cancelOffer = this.cancelOffer.bind(this);
    this.handleLowestListingText = this.handleLowestListingText.bind(this);
  }

  onPress() {
    const options = {
      options: ['Cancel Offer', 'Cancel'],
      cancelButtonIndex: 1,
      destructiveButtonIndex: 0,
      title: 'Offer Options',
      tintColor: 'black',
    };

    ActionSheetIOS.showActionSheetWithOptions(options, async result => {
      switch (result) {
        case 0:
          this.cancelOffer();
          break;
        default:
          break;
      }
    });
  }

  async cancelOffer() {
    const { dispatch, data, offers } = this.props;
    try {
      await dispatch(deleteOffer(data.id, offers));
    } catch (err) {
      reportError(err);
    }
  }

  handleOfferText() {
    return this.props.data.product.highest_offer === 0
      ? 'N/A'
      : `$${this.props.data.product.highest_offer / 100}`;
  }

  handleLowestListingText() {
    return this.props.data.product.lowest_listing === 0
      ? 'N/A'
      : `$${this.props.data.product.lowest_listing}`;
  }

  handleUsedAndSizeText() {
    return `New / ${humanizeSize(this.props.data.size)}`;
  }

  render() {
    return (
      <OffersSentListItemView
        lowestListing={this.handleLowestListingText()}
        offerText={this.handleOfferText()}
        offerAmount={this.props.data.charge_amount / 100}
        timeStamp={monthDateAndYearFormatter(this.props.data.created_at)}
        photo={safeImage(this.props.data.product.photos_thumb)}
        title={this.props.data.product.name}
        sizeAndConditionText={this.handleUsedAndSizeText()}
        onPress={this.onPress}
      />
    );
  }
}

OffersSentListItem.propTypes = {
  data: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    size: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
    product: PropTypes.shape({
      name: PropTypes.string.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      lowest_listing: PropTypes.number.isRequired, // TODO replace with lowestListing for product size combo
      highest_offer: PropTypes.number.isRequired, // TODO replace with highestOffer for product size combo
    }).isRequired,
  }).isRequired,
  lowestListing: PropTypes.number.isRequired,
  highestOffer: PropTypes.number.isRequired,
};

const mapStateToProps = state => ({
  offers: state.inventory.offers.buyerOffers.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OffersSentListItem);
