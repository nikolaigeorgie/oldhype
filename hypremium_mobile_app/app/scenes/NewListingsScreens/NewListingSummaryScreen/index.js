import React, { PureComponent } from 'react';
import { LayoutAnimation, View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { Answers } from 'react-native-fabric';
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
  editListingPrice,
  updateListingState,
} from '../../../redux/Inventory/Listings/actions';
import NewListingPhotoCaptureScreen from '../NewListingPhotoCaptureScreen';
import DetailsCard from '../../../components/DetailsCard';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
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
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import { acceptOfferWithNoListingHelper } from '../../../lib/utils/OffersUtils';
import { triggerMediumHapticFeedback } from '../../../lib/utils/DeviceUtils';
import BottomListingButtons from './BottomListingButtons';
import BottomPromptModalNewListing from '../../../components/Base/Modals/BottomPromptModalNewListing';
import RequirementConfirmationButtons from './RequirementConfirmationButtons';
import { safeImage } from '../../../lib/utils/ImageUtils';

const RADIX = 10;
const SUCCESS_MODAL_ANIMATION_DELAY = 2450;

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
      errorMessage: '',
      bottomModalIsVisible: false,
      modalFailedOperation: false,
      modalSucceededOperation: false,
      bothButtonsAreConfirmed: false,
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
    this.navigateToListingDetails = this.navigateToListingDetails.bind(this);
    this.editListing = this.editListing.bind(this);
    // bottom prompt modal
    this.toggleBottomPromptModal = this.toggleBottomPromptModal.bind(this);
    this.closeBottomModal = this.closeBottomModal.bind(this);
    // two button confirmation
    this.setBothButtonsConfirmed = this.setBothButtonsConfirmed.bind(this);
    this.popBackIfOfferFailed = this.popBackIfOfferFailed.bind(this);
    this.payoutUpdateSuccess = this.payoutUpdateSuccess.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingSummaryScreen');
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  setBothButtonsConfirmed(value) {
    this.setState({ bothButtonsAreConfirmed: value });
  }

  payoutUpdateSuccess() {
    const MODAL_DISMISS_COMPLETION = 300;
    Navigation.dismissAllModals();
    setTimeout(() => {
      this.setState({ bottomModalIsVisible: !this.state.bottomModalIsVisible });
    }, MODAL_DISMISS_COMPLETION);
  }

  toggleBottomPromptModal() {
    const {
      sellerPayout: { debit_cards: debitCards, bank_accounts: bankAccounts },
    } = this.props;
    const sellerHasPayout = debitCards.length > 0 || bankAccounts.length > 0;
    if (!sellerHasPayout) {
      Navigation.showModal({
        stack: {
          children: [
            {
              component: {
                name: Routes.PayoutCardSelectionModal,
                passProps: {
                  closeModal: () => Navigation.dismissAllModals(),
                  payoutUpdateSuccess: this.payoutUpdateSuccess,
                },
              },
            },
          ],
        },
      });
    } else {
      this.setState({ bottomModalIsVisible: !this.state.bottomModalIsVisible });
    }
  }

  closeBottomModal() {
    this.setState({ bottomModalIsVisible: false, modalFailedOperation: false });
    this.popBackIfOfferFailed();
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
      isManual,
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
        isManual,
      );

      Answers.logCustom('Listings', {
        name: product.name,
        productId: product.id,
        price: newListing.price,
        subcategory: product.subcategory.name,
        sellerIdentifier: `${sellerId}`,
        size: newListing.size,
      });
      triggerMediumHapticFeedback();
      this.setState({
        submitLoading: false,
        modalSucceededOperation: true,
        createdListing: listing,
      });

      // delay modal closing
      setTimeout(
        () => this.setState({ bottomModalIsVisible: false }),
        SUCCESS_MODAL_ANIMATION_DELAY,
      );
    } catch (err) {
      this.setState({
        submitLoading: false,
        modalFailedOperation: true,
        loading: false,
      });
      reportError(err);
    }
  }

  async acceptOffer() {
    if (!this.isValidPostAttempt()) return;
    this.setState({ loading: true, submitLoading: true });
    const {
      sellerId,
      dispatch,
      newListing,
      offer: { offerId },
      sellerAddressId,
      uuid,
    } = this.props;

    try {
      const listing = await acceptOfferWithNoListingHelper(
        offerId,
        sellerId,
        uuid,
        newListing.packaging,
        sellerAddressId,
        dispatch,
      );
      triggerMediumHapticFeedback();
      this.setState({
        loading: false,
        submitLoading: false,
        createdListing: listing,
        modalSucceededOperation: true,
      });

      // delay modal closing
      setTimeout(
        () => this.setState({ bottomModalIsVisible: false }),
        SUCCESS_MODAL_ANIMATION_DELAY,
      );
    } catch (err) {
      await this.setState({
        loading: false,
        errorMessage: err.message,
        modalFailedOperation: true,
        submitLoading: false,
      });

      setTimeout(
        () =>
          this.setState(
            { bottomModalIsVisible: false },
            this.popBackIfOfferFailed,
          ),
        SUCCESS_MODAL_ANIMATION_DELAY,
      );

      reportError(err);
    }
  }

  popBackIfOfferFailed() {
    if (
      this.state.errorMessage ===
      'offer accept error: offer has already been accepted'
    ) {
      setTimeout(() => Navigation.pop(this.props.componentId), 300);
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
      product,
    } = this.props;
    const requiresPhotos = !isNew;
    const passesVerifyPhotoLength = requiresPhotos
      ? await areAllPhotosTaken(userPhotos)
      : true;

    if (submitLoading || draftLoading || loading || !passesVerifyPhotoLength) {
      return;
    }

    const listingObject = {
      asking_price: parseInt(price, RADIX),
      size,
      defects,
      packaging,
      id,
      photos: requiresPhotos ? this.state.userPhotos : [],
    };
    try {
      this.setState({ submitLoading: true });
      await dispatch(updateListing(listingObject));
      const listState = product.state === 'approved' ? 'list' : 'list_pending';
      const listing = await dispatch(listingStateUpdate(id, listState));
      this.setState({ submitLoading: false, createdListing: listing });
    } catch (err) {
      this.setState({ submitLoading: false });
      reportError(err);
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
      this.setState({ draftLoading: false });
      reportError(err);
    }
  }

  async createDraft(listingObject, dispatch) {
    try {
      this.setState({ draftLoading: true });
      const listing = await dispatch(createListing(listingObject));
      if (this.props.isManual) {
        await dispatch(updateListingState(listing.id, 'draft'));
      }
      await dispatch(
        refreshDeactivatedListings(
          this.props.sellerId,
          'deactivated+pending_product_draft',
        ),
      );
      this.setState({ draftLoading: false });
      const { accessedFromProfile, accessedFromProduct } = this.props;

      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.DraftsScreen,
          passProps: {
            accessedFromProfile,
            accessedFromProduct,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    } catch (err) {
      this.setState({ draftLoading: false });
      reportError(err);
    }
  }

  async updateExistingDraft(listingObject, dispatch) {
    if (this.state.loading) return;
    try {
      this.setState({ draftLoading: true });
      await dispatch(updateListing(listingObject));
      await dispatch(
        refreshDeactivatedListings(
          this.props.sellerId,
          'deactivated+pending_product_draft',
        ),
      );
      this.setState({ draftLoading: false });
      const { accessedFromProfile, accessedFromProduct } = this.props;

      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.DraftsScreen,
          passProps: {
            accessedFromProfile,
            accessedFromProduct,
          },
        },
      });
    } catch (err) {
      this.setState({ draftLoading: false });
      reportError(err);
    }
  }

  navigateToItemConfirmation() {
    if (!this.state.draftLoading) {
      if (this.props.isDraft) {
        this.changeDraftToListing();
      } else if (this.props.accessedFromProfile) {
        this.editListing();
      } else if (this.props.isOffer) {
        this.acceptOffer();
      } else {
        this.submitListing();
      }
    }
  }

  navigateToListingDetails() {
    if (this.props.accessedFromProfile) {
      return Navigation.popTo(this.props.listingDetailsInProfile);
    }
    return Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingDetails,
        passProps: {
          data: this.state.createdListing,
          accessedFromViewListing: true,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  async editListing() {
    const { newListing } = this.props;
    await this.setState({ submitLoading: true });
    await this.props.dispatch(
      editListingPrice({
        id: newListing.id,
        asking_price: parseInt(newListing.price, 10),
      }),
    );
    this.setState({ submitLoading: false, createdListing: true });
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
    const { accessedFromProfile, accessedFromProduct } = this.props;
    if (createdListing) {
      if (this.props.listingDetailsInProfile !== '') {
        Navigation.popTo(this.props.listingDetailsInProfile, {
          passParams: {
            refreshData: true,
            props: new Date(),
          },
        });
      } else if (accessedFromProfile) {
        Navigation.popToRoot(this.props.componentId, {
          passParams: {
            refreshData: true,
            props: new Date(),
          },
        });
      } else if (accessedFromProduct) {
        Navigation.popToRoot(this.props.componentId);
      } else {
        Navigation.popToRoot(this.props.componentId, {
          params: { clearSearchText: true },
        });
      }
    } else {
      const { submitLoading, draftLoading, loading } = this.state;
      if (!(submitLoading || draftLoading || loading)) {
        Navigation.pop(this.props.componentId);
      }
    }
  }

  renderSummaryContent() {
    return (
      <View style={styles.summaryContainer}>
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
        </View>
        <BottomListingButtons
          toggleModal={this.toggleBottomPromptModal}
          accessedFromProfile={this.props.accessedFromProfile}
          saveToDraft={this.saveToDraft}
          draftLoading={this.state.draftLoading}
          navigateToItemConfirmation={this.navigateToItemConfirmation}
          submitLoading={this.state.submitLoading}
          isOffer={this.props.isOffer}
          loading={this.state.loading}
          submitDisabled={!this.state.bothButtonsAreConfirmed}
        />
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
          onPress={this.navigateToListingDetails}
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
        isPushingContentDown
      />
    );
  }

  render() {
    const { createdListing } = this.state;
    const {
      product: { name, photos },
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
          <View style={styles.feeContainerWrapper}>
            {!this.state.createdListing && (
              <RequirementConfirmationButtons
                onButtonStatusChange={this.setBothButtonsConfirmed}
              />
            )}
            {this.state.createdListing && (
              <View style={styles.summaryContainer}>
                <SuccessfulListingBlurb isOffer={isOffer} />
              </View>
            )}
            <View style={styles.bottomContent}>
              {!createdListing && this.renderSummaryContent()}
              {createdListing && this.renderCreatedContent(isOffer)}
            </View>
          </View>
        </View>
        <BottomPromptModalNewListing
          bottomModalIsVisible={this.state.bottomModalIsVisible}
          closeModal={this.closeBottomModal}
          onPressButton={this.navigateToItemConfirmation}
          modalSucceededOperation={this.state.modalSucceededOperation}
          modalFailedOperation={this.state.modalFailedOperation}
          isLoading={this.state.submitLoading}
          itemSize={this.props.newListing.size}
          productPhoto={safeImage(this.props.product.photos_thumb)}
          productTitle={this.props.product.name}
          priceAmount={this.props.newListing.price}
          errorStatus={this.state.errorMessage}
          operationText={
            this.props.isOffer ? 'Accept Offer' : ' Submit Listing'
          }
          acceptBlurb="You are confirming you have the item on hand, and are ready to ship within 48 hours. Otherwise, a 15% fee will be applied."
        />
      </View>
    );
  }
}

NewListingSummaryScreen.propTypes = {
  price: PropTypes.number.isRequired,
  listingDetailsInProfile: PropTypes.string,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
  product: PropTypes.shape({
    name: PropTypes.string,
    state: PropTypes.string,
    id: PropTypes.number,
    photos: PropTypes.arrayOf(PropTypes.string),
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
  isOffer: PropTypes.bool,
  offer: PropTypes.shape({
    offerId: PropTypes.number,
    payoutAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  sellerAddressId: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  isDraft: PropTypes.bool,
  isManual: PropTypes.bool.isRequired,
  sellerPayout: PropTypes.shape({
    bank_accounts: PropTypes.arrayOf(PropTypes.object).isRequired,
    debit_cards: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
};

NewListingSummaryScreen.defaultProps = {
  isDraft: false,
  listingDetailsInProfile: '',
  accessedFromProfile: false,
  accessedFromProduct: false,
  offer: { offerId: -1, payoutAmount: '' },
  isOffer: false,
};

const mapStateToProps = state => ({
  sellerId: state.user.sellerProfile.id,
  uuid: state.user.data.uuid,
  sellerAddressId: state.user.data.defaultAddress,
  sellerPayout: state.user.sellerProfile.misc.payoutOptions.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewListingSummaryScreen);
