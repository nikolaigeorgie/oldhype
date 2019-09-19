import React, { Component } from 'react';
import { connect } from 'react-redux';
import { withRouter, Route, Switch, Redirect } from 'react-router-dom';
import {
  withAuthenticator,
  ConfirmSignIn,
  ForgotPassword,
  VerifyContact
} from 'aws-amplify-react';

import Sidebar from './components/Navigation/Sidebar/Sidebar';
import SignIn from './scenes/SignIn/SignIn';

import ListingSearch from './scenes/Search/ListingSearch/ListingSearch';
import ListingProfile from './scenes/Profiles/ListingProfile/ListingProfile';
import OrderSearch from './scenes/Search/OrderSearch/OrderSearch';
import OrderProfile from './scenes/Profiles/OrderProfile/OrderProfile';
import ShipmentSearch from './scenes/Search/ShipmentSearch/ShipmentSearch';

import ProductSearch from './scenes/Search/ProductSearch/ProductSearch';
import ProductProfile from './scenes/Profiles/ProductProfile/ProductProfile';
import AddProduct from './scenes/AddProduct';

import BrandSearch from './scenes/Search/BrandSearch/BrandSearch';
import BrandProfile from './scenes/Profiles/BrandProfile/BrandProfile';

import SellerSearch from './scenes/Search/SellerSearch/SellerSearch';
import SellerProfile from './scenes/Profiles/SellerProfile/SellerProfile';

import UserSearch from './scenes/Search/UserSearch/UserSearch';
import UserProfile from './scenes/Profiles/UserProfile/UserProfile';

import Dashboard from './scenes/Dashboard/Dashboard';
import UnauthorizedUserPopUp from './components/UnauthorizedUserPopUp/UnauthorizedUserPopUp';

import { getCategories } from './services/inventory/categories/actions.js';
import { getSubcategories } from './services/inventory/subcategories/actions.js';
import { getBrands } from './services/inventory/brands/actions.js';

import './themes/bootstrap.css';
import './themes/grid.css';
import './HypremiumAP.css';

class HypremiumAP extends Component {
  componentDidMount() {
    this.props.getCategories();
    this.props.getSubcategories();
    this.props.getBrands();
  }

  render() {
    if (
      this.props.authData.signInUserSession.idToken.payload['cognito:groups'] &&
      ['Admin', 'Administrator', 'Developer', 'Authenticator'].some(group =>
        this.props.authData.signInUserSession.idToken.payload[
          'cognito:groups'
        ].includes(group)
      )
    ) {
      window.addEventListener('load', () => {
        this.forceUpdate();
      });
      return (
        <div
          className={`HypremiumAP ${this.props.loading ? 'hap-loading' : ''}`}
        >
          <Sidebar />

          <div id="content">
            <Switch>
              <Route
                path="/dashboard"
                render={() => <Dashboard client={window.gapi.client} />}
              />
              <Route path="/addproduct" component={AddProduct} />
              <Route path="/users/:id" component={UserProfile} />
              <Route path="/users" component={UserSearch} />

              <Route path="/listings/:id" component={ListingProfile} />
              <Route path="/listings" component={ListingSearch} />
              <Route path="/orders/:id" component={OrderProfile} />

              <Route path="/orders" component={OrderSearch} />
              <Route
                path="/inbound"
                render={() => <ShipmentSearch type="inbound" />}
              />
              <Route
                path="/outbound"
                render={() => <ShipmentSearch type="outbound" />}
              />

              <Route path="/products/:id" component={ProductProfile} />
              <Route path="/products" component={ProductSearch} />

              <Route path="/brands/:id" component={BrandProfile} />
              <Route path="/brands" component={BrandSearch} />

              <Route path="/sellers/:id" component={SellerProfile} />
              <Route path="/sellers" component={SellerSearch} />

              <Redirect exact to="/dashboard" />
            </Switch>
          </div>
        </div>
      );
    }
    return (
      <div className="HypremiumAP">
        <UnauthorizedUserPopUp />
      </div>
    );
  }
}

const mapStateToProps = state => ({
  loading: state.ui.loading !== 0
});

const mapDispatchToProps = dispatch => ({
  getCategories: () => {
    dispatch(getCategories());
  },
  getSubcategories: () => {
    dispatch(getSubcategories());
  },
  getBrands: () => {
    dispatch(getBrands());
  }
});

export default withAuthenticator(
  withRouter(
    connect(
      mapStateToProps,
      mapDispatchToProps
    )(HypremiumAP)
  ),
  false,
  [<SignIn />, <ConfirmSignIn />, <VerifyContact />, <ForgotPassword />]
);
