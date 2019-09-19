import React, { PureComponent } from 'react';
import { View, LayoutAnimation } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Fonts, Images } from '../../../themes';
import WalletCardView from './WalletCardView';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import ListingsFlatList from '../../../components/Base/Lists/ListingsFlatList';
import SellerRating from './SellerRating';
import {
  createMyListingsPaginator,
  createRequiresAttentionListingsPaginator,
  createInTransitListingsPaginator,
  createCompletedListingsPaginator,
} from '../../../redux/Inventory/Listings/actions';
import styles from './styles';
import ProfileCarousel from './ProfileCarousel';
import { reportError } from '../../../redux/Errors/actions';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import SellerRejected from '../../../components/Seller/SellerRejected';
import { trackScreenView } from '../../../lib/GoogleAnalytics';

const MY_LISTING_STATES = 'pending+listed+pending_product+held';
const REQUIRES_ATTENTION_STATES =
  'sold+confirmed+time_out_expired+time_out_ownership+time_out_shipment+app_rejected';
const IN_TRANSIT_STATES =
  'shipped_to_customer+shipped_to_warehouse+warehouse_rejected+shipped_to_seller+authenticated';
const COMPLETED_STATES =
  'received_by_seller+received_by_customer+declined_shipment+declined_ownership';

const CALLBACK_FOR_NAVIGATION = 500;

class NewListingsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      walletCardIsAnimating: false,
      isMounted: false,
    };
    this.myListingsPaginator = createMyListingsPaginator();
    this.requiresAttentionPaginator = createRequiresAttentionListingsPaginator();
    this.inTransitPaginator = createInTransitListingsPaginator();
    this.completedPaginator = createCompletedListingsPaginator();
    this.storeRef = this.storeRef.bind(this);
    this.walletCardIsAnimatingToggle = this.walletCardIsAnimatingToggle.bind(
      this,
    );
    this.navBarOnPressRight = this.navBarOnPressRight.bind(this);
    this.toggleWalletCardList = this.toggleWalletCardList.bind(this);
    this.unmountList = this.unmountList.bind(this);
    this.refreshSellerProducts = this.refreshSellerProducts.bind(this);
  }

  async componentDidMount() {
    trackScreenView('NewListingsScreen');
    setTimeout(this.refreshSellerProducts, CALLBACK_FOR_NAVIGATION);
  }

  async componentWillReceiveProps(nextProps) {
    if (nextProps.refreshData) {
      await this.refreshSellerProducts();
    }
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
  }

  walletCardIsAnimatingToggle() {
    this.setState({ walletCardIsAnimating: false });
  }

  async refreshSellerProducts() {
    const { isMounted, loading } = this.state;
    if (isMounted || loading) return;
    const { dispatch, sellerId } = this.props;
    this.setState({ loading: true });
    try {
      await dispatch(
        this.myListingsPaginator.reset({
          id: sellerId,
          state: MY_LISTING_STATES,
        }),
      );

      await dispatch(
        this.inTransitPaginator.reset({
          id: sellerId,
          state: IN_TRANSIT_STATES,
        }),
      );

      await dispatch(
        this.requiresAttentionPaginator.reset({
          id: sellerId,
          state: REQUIRES_ATTENTION_STATES,
        }),
      );

      await dispatch(
        this.completedPaginator.reset({
          id: sellerId,
          state: COMPLETED_STATES,
        }),
      );
      // Necessary for sequence of animation
      await this.setState({ loading: false });
      await this.setState({ isMounted: true });
    } catch (err) {
      await dispatch(reportError(err));
      this.setState({ loading: false }, () => {
        this.setState({ isMounted: true });
      });
    }
  }

  // TODO: create a on end reach check to prevent million api calls here...
  async fetchMoreListings(paginator, data, state) {
    // if (this.state.isAnimating) return;
    // const { sellerId, dispatch } = this.props;
    // try {
    //   await dispatch(paginator.appendNextPage(data, { id: sellerId, state }));
    // } catch (err) {
    //   await dispatch(reportError(err));
    // }
  }

  storeRef(ref) {
    this.walletCard = ref;
  }

  async toggleWalletCardList(index, isDown) {
    await this.setState({ walletCardIsAnimating: true });
    this.walletCard.moveAllCards(index, isDown);
  }

  navBarOnPressRight() {
    LayoutAnimation.configureNext(null);
    NavigationActions.sellAnItem({ accessedFromProfile: true });
    this.setState({ isMounted: false });
  }

  renderSellerScreen() {
    return (
      <View style={styles.wrapper}>
        <View style={styles.navBarContainer}>
          <SettingsCustomNavBar
            title={this.props.username}
            titleFontFamily={Fonts.type.medium}
            isWhite={false}
            leftImage={Images.backArrowIcon}
            onPressLeft={NavigationActions.pop}
            rightImage={Images.plusIconBlack}
            onPressRight={this.navBarOnPressRight}
          />
        </View>
        <SellerRating sellerPoints={this.props.sellerPoints} />
        <View style={styles.profileCarouselContainer}>
          <ProfileCarousel
            data={[
              { title: 'Drafts' },
              { title: 'Analytics' },
              { title: 'Contact' },
            ]}
          />
        </View>
        <WalletCardView
          ref={this.storeRef}
          walletCardIsAnimatingToggle={this.walletCardIsAnimatingToggle}
          myListings={this.renderListings(
            this.props.myListings,
            this.myListingsPaginator,
            MY_LISTING_STATES,
            'MyListings',
            0,
          )}
          myListingsCount={this.props.myListings.length}
          requiresAttentionListings={this.renderListings(
            this.props.requiresAttentionListings,
            this.requiresAttentionPaginator,
            REQUIRES_ATTENTION_STATES,
            'RequiredAttentionListings',
            1,
          )}
          requiresAttentionListingsCount={
            this.props.requiresAttentionListings.length
          }
          inTransitListings={this.renderListings(
            this.props.inTransitListings,
            this.inTransitPaginator,
            IN_TRANSIT_STATES,
            'inTransitListings',
            2,
          )}
          inTransitListingsCount={this.props.inTransitListings.length}
          completedListings={this.renderListings(
            this.props.completedListings,
            this.completedPaginator,
            COMPLETED_STATES,
            'completedListings',
            3,
          )}
          completedListingsCount={this.props.completedListings.length}
          loading={this.state.loading}
        />
      </View>
    );
  }

  renderView() {
    let viewToShow = null;
    const { sellerStatus } = this.props;

    if (sellerStatus === 'approved') {
      viewToShow = this.renderSellerScreen();
    } else if (sellerStatus === 'rejected') {
      viewToShow = <SellerRejected />;
    }

    // TODO: figure out what other use cases there are for different seller states
    return viewToShow;
  }

  unmountList() {
    this.setState({ isMounted: false });
  }

  renderListings(
    listingsGroupData,
    paginator,
    listingsGroupPath,
    keyIndentifier,
    index,
  ) {
    return (
      <ListingsFlatList
        loading={this.state.loading}
        data={listingsGroupData}
        walletCardIsAnimating={this.state.walletCardIsAnimating}
        unmount={this.unmountList}
        keyExtractor={item => `${keyIndentifier}.${item.id}`}
        onEndReached={() =>
          this.fetchMoreListings(
            paginator,
            this.props.myListings,
            listingsGroupPath,
          )
        }
        toggleWalletCardList={this.toggleWalletCardList}
        index={index}
      />
    );
  }

  render() {
    return <View style={styles.containerView}>{this.renderView()}</View>;
  }
}

NewListingsScreen.propTypes = {
  sellerStatus: PropTypes.string,
  refreshData: PropTypes.bool,
  username: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  myListings: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      asking_price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  requiresAttentionListings: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      asking_price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  inTransitListings: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      asking_price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  completedListings: PropTypes.arrayOf(
    PropTypes.shape({
      state: PropTypes.string.isRequired,
      size: PropTypes.string.isRequired,
      asking_price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  sellerPoints: PropTypes.number.isRequired,
};

NewListingsScreen.defaultProps = {
  sellerStatus: '',
  refreshData: false,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
  username: state.user.data.username,
  sellerId: state.user.sellerProfile.id,
  myListings: state.inventory.listings.sellerProfile.myListings.data,
  requiresAttentionListings:
    state.inventory.listings.sellerProfile.requiresAttentionListings.data,
  inTransitListings:
    state.inventory.listings.sellerProfile.inTransitListings.data,
  completedListings:
    state.inventory.listings.sellerProfile.completedListings.data,
  notifications: state.user.data.notifications,
  sellerPoints: state.user.sellerProfile.points,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewListingsScreen);
