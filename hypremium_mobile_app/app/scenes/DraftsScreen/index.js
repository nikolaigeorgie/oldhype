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
      refreshDeactivatedListings(
        this.props.sellerId,
        'deactivated+pending_product_draft',
      ),
    );
    this.setState({ loading: false });
  }

  render() {
    return (
      <View style={styles.containerView}>
        <DraftListings
          isDraft={this.props.isDraft}
          listingDetailsInProfile={this.props.listingDetailsInProfile}
          componentId={this.props.componentId}
          loading={this.state.loading}
          drafts={this.props.drafts}
          accessedFromProfile={this.props.accessedFromProfile}
          accessedFromCarousal={this.props.accessedFromCarousal}
          accessedFromProduct={this.props.accessedFromProduct}
        />
      </View>
    );
  }
}

DraftsScreen.propTypes = {
  isDraft: PropTypes.bool,
  listingDetailsInProfile: PropTypes.string,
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
  componentId: PropTypes.string.isRequired,
  accessedFromCarousal: PropTypes.bool,
};

DraftsScreen.defaultProps = {
  listingDetailsInProfile: '',
  isDraft: false,
  accessedFromProfile: true,
  accessedFromProduct: false,
  accessedFromCarousal: false,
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
