import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter, Link } from 'react-router-dom';

import { connect } from 'react-redux';
import {
  getListing,
  updateListingState
} from '../../../services/inventory/listingProfile/actions.js';

import OldOrderProfile from '../OrderProfile/OldOrderProfile';

import ARButton from '../../../components/ARButton/ARButton';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';
import DeleteListingButton from '../../../components/DeleteListingButton';
import ListingUpdateForm from '../../../components/Base/ListingUpdateForm';

const defaultImg =
  'https://pbs.twimg.com/profile_images/982834642205028352/Dr9VP2ua_400x400.jpg';

class ListingProfile extends Component {
  componentDidMount() {
    this.props.getListing(this.props.match.params.id);
  }

  listingInfo = () => {
    const info = [
      { key: 'listing_id:', value: this.props.listing.id },
      {
        key: 'seller_profile_id:',
        value: (
          <Link to={`/sellers/${this.props.listing.seller_profile_id}`}>
            {this.props.listing.seller_profile_id}
          </Link>
        )
      },
      {
        key: 'product_name:',
        value: this.props.listing.product ? (
          <Link to={`/products/${this.props.listing.product_id}`}>
            {this.props.listing.product.name}
          </Link>
        ) : (
          'N/A'
        )
      },
      { key: 'price:', value: this.props.listing.asking_price },
      { key: 'size:', value: this.props.listing.size || 'N/A' },
      { key: 'state:', value: this.props.listing.state || 'N/A' },
      {
        key: 'action_deadline:',
        value: new Date(this.props.listing.action_deadline).toString()
      }
    ];
    return <InfoTable id="lp-listing-info-table" info={info} />;
  };

  arButton = (id, name) => {
    return (
      <ARButton
        id="lp-ar-button"
        onAccept={() => {
          if (
            window.confirm(
              `Are you sure you want to APPROVE this listing for ${name}?`
            )
          )
            this.props.updateListingState(id, 'list');
        }}
        onReject={() => {
          if (
            window.confirm(
              `Are you sure you want to REJECT this listing for ${name}?`
            )
          )
            this.props.updateListingState(id, 'app_reject');
        }}
      />
    );
  };

  render() {
    if (this.props.listing !== null) {
      return (
        <div className="ListingProfile">
          <div>
            <DeleteListingButton listingId={this.props.listing.id} />
            <ListingUpdateForm
              id={this.props.listing.id}
              productId={this.props.listing.product_id}
            />
          </div>
          <div>
            <InfoCard title="Listing Profile" id="lp-listing-info">
              <img
                src={
                  this.props.listing.product
                    ? this.props.listing.product.photos[0]
                    : defaultImg
                }
                alt=""
              />
              {this.listingInfo()}
            </InfoCard>

            {this.props.listing.state === 'pending' &&
              this.props.listing.product !== null && (
                <InfoCard id="lp-alert" title="Alert">
                  This listing is pending approval.
                  {this.arButton(
                    this.props.listing.id,
                    this.props.listing.product.name
                  )}
                </InfoCard>
              )}
          </div>

          <OldOrderProfile />
          {this.props.showListingPhotos && (
            <div id="lp-photo-container">
              {this.props.listing &&
              this.props.listing.photos &&
              this.props.listing.photos.length > 1 ? (
                <InfoCard title="Additional Photos" id="lp-photos">
                  {this.props.listing.photos.slice(1).map((src, index) => (
                    <img key={index} src={src.url} alt="" />
                  ))}
                </InfoCard>
              ) : null}
            </div>
          )}
        </div>
      );
    }
    return null;
  }
}

ListingProfile.propTypes = {
  getListing: PropTypes.func.isRequired,
  updateListingState: PropTypes.func.isRequired,
  listing: PropTypes.object,
  showListingPhotos: PropTypes.bool
};

ListingProfile.defaultProps = {
  showListingPhotos: false
};

const mapStateToProps = state => ({
  listing: state.inventory.listingProfile
});

const mapDispatchToProps = dispatch => ({
  getListing: id => {
    dispatch(getListing(id));
  },
  updateListingState: (id, eventType) => {
    dispatch(updateListingState(id, eventType));
  }
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(ListingProfile)
);
