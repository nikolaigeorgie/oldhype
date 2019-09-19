import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import DraftListings from './DraftListings';
import { refreshDeactivatedListings } from '../../redux/Inventory/Listings/actions';
import styles from './styles';

const CALLBACK_FOR_NAVIGATION = 500;

class DraftsScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
    };
    this.fetchDeactivatedOrders = this.fetchDeactivatedOrders.bind(this);
  }

  componentDidMount() {
    setTimeout(this.fetchDeactivatedOrders, CALLBACK_FOR_NAVIGATION);
  }

  async fetchDeactivatedOrders() {
    this.setState({ loading: true });
    await this.props.dispatch(
      refreshDeactivatedListings(this.props.sellerId, 'deactivated'),
    );
    this.setState({ loading: false });
  }

  render() {
    return (
      <View style={styles.containerView}>
        <DraftListings
          loading={this.state.loading}
          drafts={this.props.drafts}
          accessedFromProfile={this.props.accessedFromProfile}
          accessedFromProduct={this.props.accessedFromProduct}
        />
      </View>
    );
  }
}

DraftsScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  drafts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      product: PropTypes.shape({ name: PropTypes.string }),
      size: PropTypes.string,
      asking_price: PropTypes.number,
    }),
  ).isRequired,
  sellerId: PropTypes.number.isRequired,
  accessedFromProfile: PropTypes.bool,
  accessedFromProduct: PropTypes.bool,
};

DraftsScreen.defaultProps = {
  accessedFromProfile: true,
  accessedFromProduct: false,
};

const mapStateToProps = state => ({
  sellerId: state.user.sellerProfile.id,
  drafts: state.inventory.listings.deactivated.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(DraftsScreen);
