import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';
import { getUser } from '../../../services/people/userProfile/actions.js';
import { getProductsByIds } from '../../../services/inventory/products/actions.js';
import { getOrdersByUser } from '../../../services/shipping/orders/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';
import ProductTable from '../../../components/Tables/ProductTable/ProductTable';
import OrderTable from '../../../components/Tables/OrderTable/OrderTable';

import './UserProfile.css';

const defaultImg = 'https://pbs.twimg.com/profile_images/993708497475796993/rZA2XPDF_400x400.jpg';

class UserProfile extends Component {
  constructor(props) {
    super(props);
    this.state = { favorite_ids: null };
  }

  componentDidMount() {
    this.props.getUser(this.props.match.params.id);
    this.props.getOrdersByUser(this.props.match.params.id);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.user && nextProps.user.favorite_ids !== prevState.favorite_ids && nextProps.user.favorite_ids && nextProps.user.favorite_ids.length !== 0) {
      nextProps.getProductsByIds(nextProps.user.favorite_ids);
      return { favorite_ids: nextProps.user.favorite_ids };
    }
    return null;
  }

  userInfo = () => {
    const info = [
      { key: 'user_id:', value: this.props.user.id },
      { key: 'name:', value: this.props.user.full_name },
      { key: 'username:', value: this.props.user.preferred_username },
      { key: 'email:', value: this.props.user.email },
      { key: 'phone:', value: this.props.user.phone_number },
      { key: 'dob:', value: new Date(this.props.user.dob).toDateString() },
    ];
    return <InfoTable id='up-user-info-table' info={info} />;
  }

  userSizes = () => {
    const info = [
      { key: 'clothing_size:', value: this.props.user.clothing_size },
      { key: 'pant_size:', value: this.props.user.pant_size },
      { key: 'shoe_size:', value: this.props.user.shoe_size },
    ];
    return <InfoTable id='up-size-table' info={info} />;
  }

  render() {
    if (this.props.user) {
      return (
        <div className='UserProfile'>
          <InfoCard title='User Profile' id='up-user-info'>
            <img src={this.props.user.avatar === '' ? defaultImg : this.props.user.avatar} alt=''/>
            {this.userInfo()}
          </InfoCard>

          <InfoCard title='Sizes' id='up-sizes'>
            {this.userSizes()}
          </InfoCard>

          {
            this.props.orders && this.props.orders.results.length !== 0 &&
            <InfoCard title='Orders' id='up-orders'>
              <OrderTable height={this.props.orders.results.length > 5 ? 350 : 35 + 35 * this.props.orders.results.length} />
            </InfoCard>
          }

          {
            this.props.user.favorite_ids && this.props.user.favorite_ids.length !== 0 &&
            <InfoCard title='Favorite Products' id='up-fav-products'>
              <ProductTable height={this.props.user.favorite_ids.length > 5 ? 550 : 50 + 100 * this.props.user.favorite_ids.length} />
            </InfoCard>
          }

        </div>
      );
    }
    return null;
  }
}

UserProfile.propTypes = {
  getUser: PropTypes.func.isRequired,
  getProductsByIds: PropTypes.func.isRequired,
  getOrdersByUser: PropTypes.func.isRequired,
  user: PropTypes.object,
  products: PropTypes.object,
  orders: PropTypes.object,
};

const mapStateToProps = state => ({
  user: state.people.userProfile,
  products: state.inventory.products,
  orders: state.shipping.orders,
});

const mapDispatchToProps = dispatch => ({
  getUser: (id) => { dispatch(getUser(id)); },
  getProductsByIds: (ids) => { dispatch(getProductsByIds(ids)); },
  getOrdersByUser: (user) => { dispatch(getOrdersByUser(user)); },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(UserProfile)
);
