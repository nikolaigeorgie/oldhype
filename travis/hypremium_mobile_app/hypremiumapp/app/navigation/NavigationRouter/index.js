import React, { Component } from 'react';
import { Scene, Router, Tabs, Stack, Lightbox } from 'react-native-router-flux';
import { Images } from '../../themes';
import styles from './styles';
import ProductDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/ProductDetailsLightBox';
import BlurredProductDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/BlurredProductDetailsLightBox';
import FeaturedDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/FeaturedDetailsLightBox';
import ReleasesDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/ReleasesDetailsLightBox';
import PhotoViewLightBox from '../PhotoViewLightBox';
import TabBar from '../TabBar';

// On-Boarding
import OnboardingDemo from '../../scenes/OnboardingDemo';
import LaunchScreen from '../../scenes/LaunchScreen';
import StoreScreen from '../../scenes/StoreScreen';
import CategoryScreen from '../../scenes/CategoryScreen';
import BrandScreen from '../../scenes/BrandScreen';
import LoginScreen from '../../scenes/LaunchScreen/LoginScreen';
import SignUpScreen from '../../scenes/LaunchScreen/NewSignUpScreen';
import SignUpEmailScreen from '../../scenes/LaunchScreen/NewSignUpScreen/NewSignUpEmailScreen';
import PhoneEntryScreen from '../../scenes/LaunchScreen/NewSignUpScreen/NewSignUpEmailScreen/PhoneEntryScreen';
import NewPasswordEntryScreen from '../../scenes/LaunchScreen/ForgotCredentialsScreen/NewPasswordEntryScreen';
import CodeVerificationScreen from '../../scenes/LaunchScreen/NewSignUpScreen/NewSignUpEmailScreen/CodeVerificationScreen';
import ForgotCredentialsScreen from '../../scenes/LaunchScreen/ForgotCredentialsScreen';
import OnBoardingBrands from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingBrands';
import OnBoardingSizes from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingSizes';
import OnBoardingPaymentAndAddressScreen from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingPaymentAndAddress';
import OnBoardingWelcomeScreen from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingWelcomeScreen';
import OnBoardingUsername from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingUsername';
// User Profile
import NewProfileScreen from '../../scenes/ProfileScreen';
import NewListingsScreen from '../../scenes/ProfileScreen/NewListingsScreen';
import NewListingDetailsScreen from '../../scenes/ProfileScreen/NewListingsScreen/NewListingDetailsScreen';
import OrderDetailsScreen from '../../scenes/ProfileScreen/ProfileOrdersScreen/OrderDetailsScreen';
import SellerAnalyticsScreen from '../../scenes/ProfileScreen/NewListingsScreen/SellerAnalyticsScreen';
import NewSellerOnBoardingScreen from '../../scenes/SellerOnBoardingScreen';
import ProfileOrdersScreen from '../../scenes/ProfileScreen/ProfileOrdersScreen';
import ShowAllScreen from '../../scenes/ShowAllScreen';
import ProfileNotificationsScreen from '../../scenes/ProfileScreen/ProfileNotificationsScreen';
import ProfileFavoritesScreen from '../../scenes/ProfileScreen/ProfileFavoritesScreen';
import ContactScreen from '../../scenes/SettingsScreen/ContactScreen';
import OffersScreen from '../../scenes/DEPRECATEDOffersScreen';
import ProfileOffersScreen from '../../scenes/ProfileOffersScreen';
import ProfileOffersDetailedScreen from '../../scenes/ProfileOffersDetailedScreen';
// Post New Listing Screens
import NewSellItemScreen from '../../scenes/NewListingsScreens';
import NewSellItemSizePickerScreen from '../../scenes/NewListingsScreens/NewListingSizeScreen';
import NewSellItemPricePickerScreen from '../../scenes/NewListingsScreens/NewListingPriceScreen';
import NewListingSummaryScreen from '../../scenes/NewListingsScreens/NewListingSummaryScreen';
import DraftsScreen from '../../scenes/DraftsScreen';
import NewListingPhotoCaptureScreen from '../../scenes/NewListingsScreens/NewListingPhotoCaptureScreen';
import NewListingDefectsScreen from '../../scenes/NewListingsScreens/NewListingDefectsScreen';
import NewListingPackagingScreen from '../../scenes/NewListingsScreens/NewListingPackagingScreen';
import NewListingManualScreen from '../../scenes/NewListingsScreens/NewListingManualScreen';
import NewListingManualFinalizationScreen from '../../scenes/NewListingsScreens/NewListingManualScreen/NewListingManualFinalizationScreen';
import ShipmentInformationScreen from '../../scenes/ProfileScreen/NewListingsScreen/NewListingDetailsScreen/ShipmentInformationScreen';
// Seller stripe registration
import SellerRegistrationAddressScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerRegistrationAddressScreen';
import SellerRegistrationInformationScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerRegistrationInformationScreen';
import SellerApplicationConfirmationScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerApplicationConfirmationScreen';
import SearchScreen from '../../scenes/SearchScreen';
import SearchResultsScreen from '../../scenes/SearchResultsScreen';
import LandingLoader from '../../components/Lottie/LandingLoader';
// Seller Payment Dashboard Screens
import PaymentDashboardScreen from '../../scenes/PaymentDashboardScreen';
import PayoutSelectionScreen from '../../scenes/PaymentDashboardScreen/PayoutAccountSelectionScreen';
import PayoutAmountScreen from '../../scenes/PaymentDashboardScreen/PayoutAccountSelectionScreen/PayoutAmountScreen';
import PayoutSuccessScreen from '../../scenes/PaymentDashboardScreen/PayoutAccountSelectionScreen/PayoutSuccessScreen';
import NewListingFunnel from '../../scenes/NewListingFunnel';
import SellerRejected from '../../components/Seller/SellerRejected';
import GraphModal from '../../components/Base/Modals/GraphModal';
import ModalWrapper from '../../components/Base/Modals/ModalWraper';
// Settings Screens
import SettingsScreen from '../../scenes/SettingsScreen';
import EditProfileScreen from '../../scenes/SettingsScreen/EditProfileScreen';
import FAQScreen from '../../scenes/SettingsScreen/FAQScreen';
import MyAddressesScreen from '../../scenes/SettingsScreen/MyAddressesScreen';
import MyBrandsScreen from '../../scenes/SettingsScreen/MyBrandsScreen';
import MySizesScreen from '../../scenes/SettingsScreen/MySizesScreen';
import NotificationSettingsScreen from '../../scenes/SettingsScreen/NotificationSettingsScreen';
import PaymentSettingsScreen from '../../scenes/SettingsScreen/PaymentSettingsScreen';
import PrivacyPolicyScreen from '../../scenes/SettingsScreen/PrivacyPolicyScreen';
import TermsOfServiceScreen from '../../scenes/SettingsScreen/TermsOfServiceScreen';
import SellerProfileRedirect from '../../scenes/SellerProfileRedirect';

class NavigationRouter extends Component {
  render() {
    return (
      <Router
        hideNavBar
        backButtonImage={Images.backArrowIcon}
        leftButtonIconStyle={styles.leftButton}
        sceneStyle={{ backgroundColor: 'white' }}
        headerMode="none"
      >
        <Lightbox hideNavBar>
          <Lightbox key="lightbox" hideNavBar>
            <Stack hideNavBar>
              <Scene
                key="onboardingDemo"
                component={OnboardingDemo}
                hideNavBar
              />
              <Scene
                key="requestToSell"
                component={SellerRegistrationInformationScreen}
                hideNavBar
              />
              <Scene
                key="requestToSellAddress"
                component={SellerRegistrationAddressScreen}
                hideNavBar
              />
              <Scene
                key="sellerApplicationConfirmation"
                component={SellerApplicationConfirmationScreen} // panHandlers={null}
                hideNavBar
              />
              <Scene
                key="sellerRejected"
                component={SellerRejected}
                hideNavBar
              />
              <Scene
                initial
                key="landingLoader"
                component={LandingLoader}
                title="LaunchScreen"
                hideNavBar
              />
              <Scene
                key="launchScreen"
                component={LaunchScreen}
                title="LaunchScreen"
                panHandlers={null}
                hideNavBar
              />
              <Scene key="loginScreen" component={LoginScreen} hideNavBar />
              <Scene key="signUpScreen" component={SignUpScreen} hideNavBar />
              <Scene
                key="signUpEmailScreen"
                component={SignUpEmailScreen}
                hideNavBar
                panHandlers={null}
              />
              <Scene
                key="phoneEntryScreen"
                component={PhoneEntryScreen}
                hideNavBar
              />
              <Scene
                key="verifyCodeScreen"
                component={CodeVerificationScreen}
                hideNavBar
              />
              <Scene
                key="forgotCredentialsScreen"
                component={ForgotCredentialsScreen}
                hideNavBar
              />
              <Scene
                key="newPasswordEntryScreen"
                component={NewPasswordEntryScreen}
                hideNavBar
              />
              <Scene key="category" component={CategoryScreen} hideNavBar />
              <Scene key="brand" component={BrandScreen} hideNavBar />
              <Scene key="showAll" component={ShowAllScreen} hideNavBar />
              <Tabs
                key="tabbar"
                swipeEnabled={false}
                showLabel={false}
                panHandlers={null}
                tabBarComponent={TabBar}
              >
                <Stack key="storeScreen" hideNavBar>
                  <Scene key="store" component={StoreScreen} hideNavBar />
                </Stack>
                <Scene key="search" component={SearchScreen} hideNavBar />
                <Stack key="listingFunnelStack" hideNavBar>
                  <Scene
                    key="listingFunnel"
                    component={NewListingFunnel}
                    hideNavBar
                  />
                </Stack>
                <Stack key="profileNotificationsStack" hideNavBar>
                  <Scene
                    key="profileNotifications"
                    component={ProfileNotificationsScreen}
                    hideNavBar
                  />
                </Stack>
                <Stack key="profileStack" hideNavBar>
                  <Scene
                    key="profile"
                    component={NewProfileScreen}
                    hideNavBar
                  />
                </Stack>
              </Tabs>
              <Scene
                key="profileOrders"
                component={ProfileOrdersScreen}
                hideNavBar
              />
              <Scene
                key="profileFavorites"
                component={ProfileFavoritesScreen}
                hideNavBar
              />
              <Scene
                key="profileListings"
                component={NewListingsScreen}
                hideNavBar
              />
              <Scene
                key="sellerProfileRedirect"
                component={SellerProfileRedirect}
                hideNavBar
              />
              <Scene
                key="listingDetails"
                component={NewListingDetailsScreen}
                hideNavBar
              />
              <Scene
                key="orderDetails"
                component={OrderDetailsScreen}
                hideNavBar
              />
              <Scene
                key="shipmentInformation"
                component={ShipmentInformationScreen}
                hideNavBar
              />
              <Scene
                key="sellerAnalyticsScreen"
                component={SellerAnalyticsScreen}
                hideNavBar
              />
              {/* Settings Screens */}
              <Scene
                key="settingsScreen"
                component={SettingsScreen}
                hideNavBar
              />
              <Scene
                key="editProfileScreen"
                component={EditProfileScreen}
                hideNavBar
              />
              <Scene key="faqScreen" component={FAQScreen} hideNavBar />
              <Scene
                key="myAddressesScreen"
                component={MyAddressesScreen}
                hideNavBar
              />
              <Scene
                key="myBrandsScreen"
                component={MyBrandsScreen}
                hideNavBar
              />
              <Scene key="mySizesScreen" component={MySizesScreen} hideNavBar />
              <Scene
                key="notificationSettingsScreen"
                component={NotificationSettingsScreen}
                hideNavBar
              />
              <Scene
                key="paymentSettingsScreen"
                component={PaymentSettingsScreen}
                hideNavBar
              />
              <Scene
                key="privacyPolicyScreen"
                component={PrivacyPolicyScreen}
                hideNavBar
              />
              <Scene
                key="termsOfServiceScreen"
                component={TermsOfServiceScreen}
                hideNavBar
              />
              {/* Payout Screens */}
              <Scene
                key="paymentDashboard"
                component={PaymentDashboardScreen}
                hideNavBar
              />
              <Scene
                key="payoutSelection"
                component={PayoutSelectionScreen}
                hideNavBar
              />
              <Stack hideNavBar>
                <Lightbox hideNavBar>
                  <Scene
                    key="payoutAmountScreen"
                    component={PayoutAmountScreen}
                    hideNavBar
                    initial
                  />
                  <Scene
                    key="PayoutOptionsDashboard"
                    component={ModalWrapper}
                    hideNavBar
                    panHandlers={null}
                  />
                </Lightbox>
              </Stack>
              <Scene
                key="payoutSuccessScreen"
                component={PayoutSuccessScreen}
                hideNavBar
              />
              {/* Seller Screens */}
              <Scene
                key="sellAnItem"
                component={NewSellItemScreen}
                hideNavBar
              />
              <Scene
                key="sellItemSizes"
                component={NewSellItemSizePickerScreen}
                hideNavBar
              />
              <Scene
                key="newListingDefects"
                component={NewListingDefectsScreen}
                hideNavBar
              />
              <Scene
                key="newListingPackaging"
                component={NewListingPackagingScreen}
                hideNavBar
              />
              <Scene
                key="newListingManual"
                component={NewListingManualScreen}
                hideNavBar
              />
              <Scene
                key="manualListingFinalization"
                component={NewListingManualFinalizationScreen}
                hideNavBar
              />
              <Stack hideNavBar>
                <Lightbox hideNavBar>
                  <Scene
                    key="sellItemPricePicker"
                    component={NewSellItemPricePickerScreen}
                    hideNavBar
                    initial
                  />
                  <Scene key="graphModal" component={GraphModal} hideNavBar />
                </Lightbox>
              </Stack>
              <Scene
                key="newListingSummaryScreen"
                component={NewListingSummaryScreen}
                hideNavBar
              />
              <Scene key="offersScreen" component={OffersScreen} hideNavBar />
              <Scene
                key="profileOffersScreen"
                component={ProfileOffersScreen}
                hideNavBar
              />
              <Scene
                key="profileOffersDetailedScreen"
                component={ProfileOffersDetailedScreen}
                hideNavBar
              />
              <Scene key="draftsScreen" component={DraftsScreen} hideNavBar />
              <Scene
                key="newListingPhotoCapture"
                component={NewListingPhotoCaptureScreen}
                hideNavBar
              />
              {/* Settings Screens */}
              <Scene key="contactScreen" component={ContactScreen} hideNavBar />

              <Scene
                key="onBoardingBrandsScreen"
                component={OnBoardingBrands}
                panHandlers={null}
                hideNavBar
              />
              <Scene
                key="onBoardingSizesScreen"
                component={OnBoardingSizes}
                panHandlers={null}
                hideNavBar
              />
              <Scene
                key="onBoardingPaymentAndAddress"
                component={OnBoardingPaymentAndAddressScreen}
                panHandlers={null}
                hideNavBar
              />
              <Scene
                key="onBoardingUsername"
                component={OnBoardingUsername}
                panHandlers={null}
                hideNavBar
              />
              <Scene
                key="onBoardingWelcomeScreen"
                component={OnBoardingWelcomeScreen}
                panHandlers={null}
                hideNavBar
              />
              <Scene
                key="searchResults"
                hideNavBar
                component={SearchResultsScreen}
              />
              {/* On-Boarding Seller */}
              <Scene
                key="sellerOnBoardingScreen"
                component={NewSellerOnBoardingScreen}
                hideNavBar
                panHandlers={null}
              />
            </Stack>
            <Scene
              key="productDetailsLightBox"
              component={ProductDetailsLightBox}
              hideNavBar
            />

            <Scene
              key="blurredProductDetailsLightBox"
              component={BlurredProductDetailsLightBox}
              hideNavBar
            />

            <Scene
              key="releasesDetailsLightBox"
              component={ReleasesDetailsLightBox}
              hideNavBar
            />
            <Scene
              key="featuredDetailsLightBox"
              component={FeaturedDetailsLightBox}
              hideNavBar
            />
            <Scene
              key="photoViewLightBox"
              component={PhotoViewLightBox}
              hideNavBar
            />
          </Lightbox>
          <Scene
            key="relatedProducts"
            component={ProductDetailsLightBox}
            hideNavBar
          />
        </Lightbox>
      </Router>
    );
  }
}

export default NavigationRouter;
