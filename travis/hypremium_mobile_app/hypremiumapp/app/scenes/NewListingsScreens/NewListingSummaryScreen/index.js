import React, { PureComponent } from 'react';
import { LayoutAnimation, View } from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import { Images, Scaled } from '../../../themes';
import styles from './styles';
import AddPhotosToListing from '../../../components/Base/Lists/AddPhotosToListing';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import {
  createListing,
  updateListing,
  listingStateUpdate,
  refreshDeactivatedListings,
} from '../../../redux/Inventory/Listings/actions';
import NewListingPhotoCaptureScreen from '../NewListingPhotoCaptureScreen';
import DetailsCard from '../../../components/DetailsCard';
import { reportError } from '../../../redux/Errors/actions';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import SuccessfulListingBlurb from './SuccessfulListingBlurb';
import {
  listingImageTypes,
  areAllPhotosTaken,
  processListingPhotos,
} from '../../../lib/utils/NewListings/ImageProcessing';
import { postListing } from '../../../lib/utils/ListingUtils';
import { oneButtonAlert, twoButtonAlert } from '../../../lib/utils/AlertUtils';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import OfferInformationBlurb from './OfferInformationBlurb';
import { handleAcceptOfferWithNoListing } from '../../../redux/Inventory/Offers/actions';

const RADIX = 10;
const DELAY_TO_REFRESH_POP = 1000;
const FOCUS_KEYBOARD_DELAY = 100;

class NewListingSummaryScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      currentPhotoIndex: 0,
      photoCameraVisible: false,
      userPhotos: props.newListing.userPhotos || [],
      initialPhotosTaken: false,
      submitLoading: false,
      draftLoading: false,
      createdListing: undefined,
      loading: false,
    };

    this.navigateToItemConfirmation = this.navigateToItemConfirmation.bind(
      this,
    );
    this.saveToDraft = this.saveToDraft.bind(this);
    this.closeButtonPressed = this.closeButtonPressed.bind(this);
    this.confirmDraft = this.confirmDraft.bind(this);
    this.handleDraftSubmission = this.handleDraftSubmission.bind(this);
    this.missingPhotosModal = this.missingPhotosModal.bind(this);
    this.updateExistingDraft = this.updateExistingDraft.bind(this);
    this.acceptOffer = this.acceptOffer.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingSummaryScreen');
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  missingPhotosModal() {
    const { isNew } = this.props.newListing;
    const remainingPhotos = this.state.userPhotos.filter(photo =>
      listingImageTypes.includes(photo.base64 || photo.url),
    );

    if (remainingPhotos.length > 0 && !isNew) {
      return oneButtonAlert(
        'Missing Photos',
        `You have ${remainingPhotos.length} photos left to take.`,
        { text: 'OK', onPress: () => {} },
      );
    }
    return true;
  }

  async submitListing() {
    if (!this.isValidPostAttempt()) return;
    this.setState({ submitLoading: true });
    const { userPhotos } = this.state;
    const {
      uuid,
      sellerId,
      dispatch,
      product,
      newListing,
      sellerAddressId,
    } = this.props;
    try {
      const listing = await postListing(
        uuid,
        sellerId,
        dispatch,
        product,
        newListing,
        userPhotos,
        sellerAddressId,
      );
      this.setState({ submitLoading: false, createdListing: listing });
    } catch (err) {
      await dispatch(reportError(err));
      this.setState({ submitLoading: false });
    }
  }

  async acceptOffer() {
    if (!this.isValidPostAttempt()) return;
    this.setState({ loading: true });
    const {
      sellerId,
      dispatch,
      newListing,
      offer: { offerId },
      sellerAddressId,
      uuid,
    } = this.props;

    try {
      const heldListing = await dispatch(
        handleAcceptOfferWithNoListing(
          sellerId,
          offerId,
          newListing.packaging,
          sellerAddressId,
          uuid,
        ),
      );

      this.setState({ loading: false, createdListing: heldListing });
    } catch (err) {
      await dispatch(reportError(err));
      this.setState({ loading: false });
    }
  }

  async saveToDraft() {
    const { submitLoading, draftLoading, loading } = this.state;
    if (submitLoading || draftLoading || loading) {
      return;
    }
    this.confirmDraft();
  }

  async changeDraftToListing() {
    const { submitLoading, draftLoading, loading, userPhotos } = this.state;
    const {
      dispatch,
      newListing: { isNew, id, price, size, defects, packaging },
    } = this.props;
    const requiresPhotos = !isNew;
    const passesVerifyPhotoLength = requiresPhotos
      ? await areAllPhotosTaken(userPhotos)
      : true;

    if (submitLoading || draftLoading || loading || !passesVerifyPhotoLength) {
      return;
    }

    const listingObject = {
      askingPrice: price,
      size,
      defects,
      packaging,
      id,
      photos: requiresPhotos ? this.state.userPhotos : [],
    };

    try {
      this.setState({ submitLoading: true });
      await dispatch(updateListing(listingObject));
      const listing = await dispatch(listingStateUpdate(id, 'list'));
      this.setState({ submitLoading: false, createdListing: listing });
    } catch (err) {
      this.props.dispatch(reportError(err));
      this.setState({ submitLoading: false });
    }
  }

  async handleDraftSubmission() {
    try {
      this.setState({ draftLoading: true });
      const { userPhotos } = this.state;
      const {
        uuid,
        sellerId,
        dispatch,
        product: { id: productId },
        sellerAddressId,
      } = this.props;
      const {
        id,
        size,
        price,
        isNew,
        tags,
        packaging,
        defectsArray,
      } = this.props.newListing;

      const photos = isNew
        ? []
        : await processListingPhotos(userPhotos, dispatch);

      const listingObject = {
        seller_profile_id: sellerId,
        product_id: productId,
        asking_price: parseInt(price, RADIX),
        size,
        photos,
        tags,
        defects: defectsArray,
        packaging,
        id,
        is_new: isNew,
        user_id: uuid,
        seller_address_id: sellerAddressId,
      };

      return id
        ? this.updateExistingDraft(listingObject, dispatch)
        : this.createDraft(listingObject, dispatch);
    } catch (err) {
      await this.props.dispatch(reportError(err));
      return this.setState({ draftLoading: false });
    }
  }

  async createDraft(listingObject, dispatch) {
    try {
      this.setState({ draftLoading: true });
      await dispatch(createListing(listingObject));
      await dispatch(
        refreshDeactivatedListings(this.props.sellerId, 'deactivated'),
      );
      this.setState({ draftLoading: false });
      const { accessedFromProfile, accessedFromProduct } = this.props;
      NavigationActions.draftsScreen({
        accessedFromProfile,
        accessedFromProduct,
      });
    } catch (err) {
      await this.props.dispatch(reportError(err));
      this.setState({ draftLoading: false });
    }
  }

  async updateExistingDraft(listingObject, dispatch) {
    if (this.state.loading) return;
    try {
      this.setState({ draftLoading: true });
      await dispatch(updateListing(listingObject));
      await dispatch(
        refreshDeactivatedListings(this.props.sellerId, 'deactivated'),
      );
      this.setState({ draftLoading: false });
      const { accessedFromProfile, accessedFromProduct } = this.props;
      NavigationActions.draftsScreen({
        accessedFromProfile,
        accessedFromProduct,
      });
    } catch (err) {
      await dispatch(reportError(err));
      this.setState({ draftLoading: false });
    }
  }

  navigateToItemConfirmation() {
    if (!this.state.draftLoading) {
      if (this.props.newListing.id) {
        this.changeDraftToListing();
      } else {
        this.submitListing();
      }
    }
  }

  confirmDraft() {
    const title = 'Are you sure you want to save this as a draft?';
    const leftButton = {
      text: 'Cancel',
      onPress: () => {},
      style: 'cancel',
    };
    const rightButton = {
      text: 'Submit',
      onPress: this.handleDraftSubmission,
    };
    return twoButtonAlert('Overview', title, leftButton, rightButton);
  }

  isValidPostAttempt() {
    const { submitLoading, draftLoading, loading } = this.state;
    return !(
      submitLoading ||
      draftLoading ||
      loading ||
      !this.missingPhotosModal()
    );
  }

  closeButtonPressed() {
    const { createdListing } = this.state;
    const { accessedFromProfile, accessedFromProduct, inputRef } = this.props;

    if (createdListing) {
      if (accessedFromProfile) {
        NavigationActions.popTo('profileListings');
        setTimeout(() => {
          NavigationActions.refresh({
            refreshData: true,
            props: new Date(),
          });
        }, DELAY_TO_REFRESH_POP);
      } else if (accessedFromProduct) {
        NavigationActions.replace('storeScreen');
      } else {
        NavigationActions.popTo('listingFunnel');
        NavigationActions.refresh({ clearSearchText: true });
      }
    } else {
      const { submitLoading, draftLoading, loading } = this.state;
      if (!(submitLoading || draftLoading || loading)) {
        NavigationActions.pop();
        setTimeout(inputRef.focus, FOCUS_KEYBOARD_DELAY);
      }
    }
  }

  renderBottomButtons() {
    if (this.props.isOffer) {
      return (
        <View style={[styles.bottomButtonsContainer, styles.centerButton]}>
          <WhiteButton
            text="ACCEPT OFFER"
            onPress={this.acceptOffer}
            widthPercentage="55%"
            paddingHorizontal={15}
            letterSpacing={1.5}
            isLoading={this.state.loading}
          />
        </View>
      );
    }

    return (
      <View style={styles.bottomButtonsContainer}>
        <WhiteButton
          text="SAVE AS DRAFT"
          onPress={this.saveToDraft}
          widthPercentage="45%"
          paddingHorizontal={10}
          letterSpacing={1.5}
          isLoading={this.state.draftLoading}
        />
        <WhiteButton
          text="SUBMIT"
          onPress={this.navigateToItemConfirmation}
          widthPercentage="45%"
          letterSpacing={1.5}
          paddingHorizontal={10}
          isLoading={this.state.submitLoading}
        />
      </View>
    );
  }

  renderSummaryContent() {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.imagesContainer}>
          {!this.props.newListing.isNew && (
            <AddPhotosToListing
              onPress={(product, index) => {
                this.setState({
                  currentPhotoIndex: index,
                  photoCameraVisible: true,
                });
              }}
              userPhotos={this.state.userPhotos}
            />
          )}
          {this.props.isOffer && (
            <OfferInformationBlurb
              payoutAmount={this.props.offer.payoutAmount}
            />
          )}
        </View>
        {this.renderBottomButtons()}
        <NewListingPhotoCaptureScreen
          currentPhotoIndex={this.state.currentPhotoIndex}
          isVisible={this.state.photoCameraVisible}
          initialPhotosTaken={this.state.initialPhotosTaken}
          userPhotos={this.state.userPhotos}
          close={() => this.setState({ photoCameraVisible: false })}
          doneCapturing={userPhotos => {
            this.setState({
              userPhotos,
              photoCameraVisible: false,
              initialPhotosTaken: true,
            });
          }}
          x
        />
      </View>
    );
  }

  renderCreatedContent() {
    return (
      <View style={styles.ViewListingContainer}>
        <WhiteButton
          text="VIEW LISTING"
          letterSpacing={1.5}
          onPress={() =>
            NavigationActions.listingDetails({
              data: this.state.createdListing,
              accessedFromViewListing: true,
            })
          }
        />
      </View>
    );
  }

  renderNavTitle(createdListing) {
    if (createdListing && this.props.isOffer) {
      return 'Offer Accepted';
    } else if (createdListing) {
      return 'Listing Created';
    } else if (this.props.isOffer) {
      return 'Accept Offer';
    }

    return 'Overview';
  }

  renderNavBar(createdListing) {
    return (
      <SettingsCustomNavBar
        title={this.renderNavTitle(createdListing)}
        isWhite={false}
        leftImage={createdListing ? Images.closeIcon : Images.backArrowIcon}
        onPressLeft={this.closeButtonPressed}
        textTopPadding={20}
        marginTop={Scaled.navBarOffset}
        top={0}
      />
    );
  }

  render() {
    const { createdListing } = this.state;
    const {
      product: { name, photos_thumb: photos },
      newListing: { size, price },
      isOffer,
    } = this.props;

    return (
      <View style={styles.container}>
        {this.renderNavBar(createdListing)}
        <View style={styles.bodyContainer}>
          <DetailsCard
            name={name}
            size={size}
            price={price}
            photos={photos}
            isOffer={isOffer}
          />
          {!createdListing && this.renderSummaryContent()}
          {this.state.createdListing && (
            <SuccessfulListingBlurb isOffer={isOffer} />
          )}
          {createdListing && this.renderCreatedContent()}
        </View>
      </View>
    );
  }
}

NewListingSummaryScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
  product: PropTypes.shape({
    name: PropTypes.string,
    id: PropTypes.number,
    photos_thumb: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  newListing: PropTypes.shape({
    size: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    isNew: PropTypes.bool.isRequired,
    id: PropTypes.number,
    defectsArray: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.bool),
      PropTypes.arrayOf(PropTypes.string),
    ]),
    tags: PropTypes.bool,
    packaging: PropTypes.string,
    userPhotos: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        base64: PropTypes.string,
        url: PropTypes.string,
      }),
    ).isRequired,
  }).isRequired,
  accessedFromProfile: PropTypes.bool,
  accessedFromProduct: PropTypes.bool,
  inputRef: PropTypes.shape({
    focus: PropTypes.func.isRequired,
  }),
  isOffer: PropTypes.bool,
  offer: PropTypes.shape({
    offerId: PropTypes.number,
    payoutAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  sellerAddressId: PropTypes.number.isRequired,
};

NewListingSummaryScreen.defaultProps = {
  accessedFromProfile: false,
  inputRef: null,
  accessedFromProduct: false,
  offer: { offerId: -1, payoutAmount: '' },
  isOffer: false,
};

const mapStateToProps = state => ({
  sellerId: state.user.sellerProfile.id,
  uuid: state.user.data.uuid,
  sellerAddressId: state.user.data.defaultAddress,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewListingSummaryScreen);
