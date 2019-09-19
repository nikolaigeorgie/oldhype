import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter, Link } from 'react-router-dom';

import { connect } from 'react-redux';
import { getSeller, updateSellerState } from '../../../services/people/sellerProfile/actions.js';
import { getListingsBySeller } from '../../../services/inventory/listings/actions.js';

import ARButton from '../../../components/ARButton/ARButton';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';
import ListingTable from '../../../components/Tables/ListingTable/ListingTable';

import './SellerProfile.css';

const defaultImg = 'https://pbs.twimg.com/profile_images/993708497475796993/rZA2XPDF_400x400.jpg';

class SellerProfile extends Component {
  componentDidMount() {
    this.props.getSeller(this.props.match.params.id);
    this.props.getListingsBySeller(this.props.match.params.id);
  }

  sellerInfo = () => {
    const info = [
      { key: 'seller_id:', value: this.props.seller.id },
      { key: 'username:' , value: this.props.seller.user ?
        <Link to={`/users/${this.props.seller.user.id}`}>
          {this.props.seller.user.preferred_username}
        </Link> : 'N/A'
      },
      { key: 'name:', value: this.props.seller.user ? this.props.seller.user.full_name : 'N/A' },
      { key: 'email', value: this.props.seller.user ? this.props.seller.user.email : 'N/A'},
      { key: 'phone:', value: this.props.seller.user ? this.props.seller.user.phone_number : 'N/A' },
    ];
    return <InfoTable id='sp-seller-info-table' info={info} />;
  }

  sellerStats = () => {
    const info = [
      { key: 'state:', value: this.props.seller.state || 'N/A' },
      { key: 'auto allow:', value: this.props.seller.auto_allow ? 'enabled' : 'disabled' },
      { key: 'points:', value: this.props.seller.points },
    ];
    return <InfoTable info={info} />;
  }

  arButton = (id, name) => {
    return (
      <ARButton id='sp-ar-button'
        onAccept={() => {
          if (window.confirm(`Are you sure you want to APPROVE ${name}?`))
            this.props.updateSellerState(id, 'approve'); }
        }
        onReject={() => {
          if (window.confirm(`Are you sure you want to REJECT ${name}?`))
            this.props.updateSellerState(id, 'reject'); }
        }
      />
    );
  }

  render() {
    if (this.props.seller) {
      return (
        <div className='SellerProfile'>

          <div id='sp-seller-container'>
            <InfoCard title='Seller Profile' id='sp-seller-info'>
              <img src={this.props.seller.user ? this.props.seller.user.avatar || defaultImg : defaultImg} alt=''/>
              {this.sellerInfo()}
            </InfoCard>
          </div>

          <div id='sp-stats-container'>
            <InfoCard id='sp-stats' title='Stats'>
              {this.sellerStats()}
            </InfoCard>

            {
              this.props.seller.state === 'pending' &&
              <InfoCard id='sp-alert' title='Alert'>
                This seller is pending approval.
                {this.arButton(this.props.seller.id, this.props.seller.legal_name)}
              </InfoCard>
            }
          </div>

          {
            this.props.listings && this.props.listings.results.length !== 0 &&
            <InfoCard id='sp-listings' title='Listings'>
              <ListingTable height={this.props.listings.results.length > 10 ? 385 : 35 + this.props.listings.results.length * 35} />
            </InfoCard>
          }

        </div>
      );
    }
    return null;
  }
}

SellerProfile.propTypes = {
  getSeller: PropTypes.func.isRequired,
  getListingsBySeller: PropTypes.func.isRequired,
  updateSellerState: PropTypes.func.isRequired,
  seller: PropTypes.object,
  listings: PropTypes.object,
};

const mapStateToProps = state => ({
  seller: state.people.sellerProfile,
  listings: state.inventory.listings,
});

const mapDispatchToProps = dispatch => ({
  getSeller: (id) => { dispatch(getSeller(id)); },
  getListingsBySeller: (id) => { dispatch(getListingsBySeller(id)); },
  updateSellerState: (id, eventType) => { dispatch(updateSellerState(id, eventType)); },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(SellerProfile)
);
