import LandingLoader from '../../components/Lottie/LandingLoader';
import StoreScreen from '../../scenes/StoreScreen';

// LIGHT BOXES
import BlurredProductDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/BlurredProductDetailsLightBox';
import FeaturedDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/FeaturedDetailsLightBox';
import ReleasesDetailsLightBox from '../../components/Base/LightBoxes/LightBoxViews/ReleasesDetailsLightBox';

// NON AUTH USER ROUTES
import OnboardingDemo from '../../scenes/OnboardingDemo';
import LaunchScreen from '../../scenes/LaunchScreen';
import LoginScreen from '../../scenes/LaunchScreen/LoginScreen';
import SignUpScreen from '../../scenes/LaunchScreen/SignUpScreens';
import SignUpPersonalDetailsScreen from '../../scenes/LaunchScreen/SignUpScreens/SignUpPersonalDetailsScreen';
import SignUpUsernameScreen from '../../scenes/LaunchScreen/SignUpScreens/SignUpUsernameScreen';
import PhoneEntryScreen from '../../scenes/LaunchScreen/SignUpScreens/PhoneEntryScreen';
import NewPasswordEntryScreen from '../../scenes/LaunchScreen/ForgotCredentialsScreen/NewPasswordEntryScreen';
import CodeVerificationScreen from '../../scenes/LaunchScreen/SignUpScreens/CodeVerificationScreen';
import ForgotCredentialsScreen from '../../scenes/LaunchScreen/ForgotCredentialsScreen';
import OnBoardingBrands from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingBrands';
import OnBoardingSizes from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingSizes';
import OnBoardingPaymentAndAddress from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingPaymentAndAddress';
import OnBoardingWelcomeScreen from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingWelcomeScreen';
import OnBoardingUsername from '../../scenes/LaunchScreen/OnBoardingScreens/OnBoardingUsername';

import ErrorReporter from '../../scenes/ErrorReporter';

import CategoryScreen from '../../scenes/CategoryScreen';
import BrandScreen from '../../scenes/BrandScreen';

// TAB BAR COMPONENTS
import ProfileNotificationsScreen from '../../scenes/ProfileScreen/ProfileNotificationsScreen';
import ProfileScreen from '../../scenes/ProfileScreen';
import ListingSoldDetailsScreen from '../../scenes/ProfileScreen/ProfileListingsScreen/ListingSoldDetailsScreen';
import OrderDetailsScreen from '../../scenes/ProfileScreen/ProfileOrdersScreen/OrderDetailsScreen';
import SellerAnalyticsScreen from '../../scenes/ProfileScreen/SellerAnalyticsScreen';
import SellerOnBoardingScreen from '../../scenes/SellerOnBoardingScreen';
import ProfileOrdersScreen from '../../scenes/ProfileScreen/ProfileOrdersScreen';
import ShowAllBestDeals from '../../scenes/ShowAllScenes/ShowAllBestDeals';
import ShowAllNewProducts from '../../scenes/ShowAllScenes/ShowAllNewProducts';
import ProfileFavoritesScreen from '../../scenes/ProfileScreen/ProfileFavoritesScreen';
import ProfileOffersScreen from '../../scenes/ProfileOffersScreen';
import ProfileListingsScreen from '../../scenes/ProfileScreen/ProfileListingsScreen';
import ProfileOffersDetailedScreen from '../../scenes/ProfileOffersDetailedScreen';
import NewSellItemScreen from '../../scenes/NewListingsScreens';
import NewSellItemSizePickerScreen from '../../scenes/NewListingsScreens/NewListingSizeScreen';
import NewSellItemPricePickerScreen from '../../scenes/NewListingsScreens/NewListingPriceScreen';
import NewListingSummaryScreen from '../../scenes/NewListingsScreens/NewListingSummaryScreen';
import DraftsScreen from '../../scenes/DraftsScreen';
import NewListingDefectsScreen from '../../scenes/NewListingsScreens/NewListingDefectsScreen';
import NewListingPackagingScreen from '../../scenes/NewListingsScreens/NewListingPackagingScreen';
import NewListingManualScreen from '../../scenes/NewListingsScreens/NewListingManualScreen';
import NewListingManualFinalizationScreen from '../../scenes/NewListingsScreens/NewListingManualScreen/NewListingManualFinalizationScreen';
import ShipmentInformationScreen from '../../scenes/ProfileScreen/ProfileListingsScreen/NewListingDetailsScreen/ShipmentInformationScreen';
import SellerRegistrationAddressScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerRegistrationAddressScreen';
import SellerRegistrationInformationScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerRegistrationInformationScreen';
import SellerApplicationConfirmationScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerApplicationConfirmationScreen';
import SearchScreen from '../../scenes/SearchScreen';
import PaymentDashboardScreen from '../../scenes/PaymentDashboardScreen';
import PayoutAmountScreen from '../../scenes/PaymentDashboardScreen/PayoutAccountSelectionScreen/PayoutAmountScreen';
import NewListingFunnel from '../../scenes/NewListingFunnel';
import SellerRejected from '../../components/Seller/SellerRejected';
import GraphModal from '../../components/Base/Modals/GraphModal';
import ModalWrapper from '../../components/Base/Modals/ModalWraper';
import SettingsScreen from '../../scenes/SettingsScreen';
import EditProfileScreen from '../../scenes/SettingsScreen/MyProfileScreen/EditProfileScreen';
import MyAddressesScreen from '../../scenes/SettingsScreen/MyAddressesScreen';
import MyBrandsScreen from '../../scenes/SettingsScreen/MyBrandsScreen';
import MySizesScreen from '../../scenes/SettingsScreen/MySizesScreen';
import NotificationSettingsScreen from '../../scenes/SettingsScreen/NotificationSettingsScreen';
import PaymentSettingsScreen from '../../scenes/SettingsScreen/PaymentSettingsScreen';
import PrivacyPolicyScreen from '../../scenes/SettingsScreen/PrivacyPolicyScreen';
import TermsOfServiceScreen from '../../scenes/SettingsScreen/TermsOfServiceScreen';
import SellerProfileRedirect from '../../scenes/SellerProfileRedirect';
import VacationModeScreen from '../../scenes/SettingsScreen/MyProfileScreen/VacationModeScreen';
import ListingProgressScreen from '../../scenes/ProfileScreen/ProfileListingsScreen/ListingProgressScreen';
import SellerIDPhotoPromptScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerIDPhotoPromptScreen';
import SellerIDVerificationScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SellerIDVerificationScreen';
import VerifyAccountScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/VerifyAccountScreen';
import SSInfoScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SSInfoScreen';
import PhotoCaptureScreen from '../../scenes/PhotoCaptureScreen';
import SSEntryScreen from '../../scenes/SellerOnBoardingScreen/NewRequestToSellScreens/SSEntryScreen';
import StripeAgreementModal from '../../components/Base/Modals/StripeAgreementModal';
import SellerDashboardScreen from '../../scenes/SellerDashboardScreen';
import SellerTierInfoModal from '../../scenes/SellerDashboardScreen/Views/SellerTierInfoModal';
import MyProfileScreen from '../../scenes/SettingsScreen/MyProfileScreen';
import SellerVerificationScreen from '../../scenes/SettingsScreen/MyProfileScreen/SellerVerificationScreen';
import SSNUpdateScreen from '../../scenes/SettingsScreen/MyProfileScreen/SellerVerificationScreen/SSNUpdateScreen';
import SuccessScreen from '../../components/SuccessScreen';
import ScanCard from '../../scenes/ScanCard';
import NoInternet from '../../scenes/NoInternet';
import WalletScreen from '../../scenes/WalletScreen';
import BillingAddressUpdateScreen from '../../scenes/BillingAddressUpdateScreen';
import FilterModal from '../../scenes/FilterModal';
import NewListingDetailsScreen from '../../scenes/ProfileScreen/ProfileListingsScreen/NewListingDetailsScreen';
import PayoutCardSelectionModal from '../../components/Base/Modals/PayoutCardSelectionModal';

export const pagesMap = [
  { id: 'LandingLoader', component: LandingLoader }, // NON AUTH USER ROUTES
  { id: 'OnboardingDemo', component: OnboardingDemo },
  { id: 'LaunchScreen', component: LaunchScreen },
  { id: 'LoginScreen', component: LoginScreen },
  { id: 'SignUpScreen', component: SignUpScreen },
  { id: 'SignUpPersonalDetailsScreen', component: SignUpPersonalDetailsScreen },
  { id: 'SignUpUsernameScreen', component: SignUpUsernameScreen },
  { id: 'PhoneEntryScreen', component: PhoneEntryScreen },
  { id: 'NewPasswordEntryScreen', component: NewPasswordEntryScreen },
  { id: 'CodeVerificationScreen', component: CodeVerificationScreen },
  { id: 'ForgotCredentialsScreen', component: ForgotCredentialsScreen },
  { id: 'OnBoardingBrands', component: OnBoardingBrands },
  { id: 'OnBoardingSizes', component: OnBoardingSizes },
  { id: 'OnBoardingPaymentAndAddress', component: OnBoardingPaymentAndAddress },
  { id: 'OnBoardingWelcomeScreen', component: OnBoardingWelcomeScreen },
  { id: 'OnBoardingUsername', component: OnBoardingUsername },
  { id: 'ErrorReporter', component: ErrorReporter }, // LIGHT BOXES
  {
    id: 'BlurredProductDetailsLightBox',
    component: BlurredProductDetailsLightBox,
  },
  { id: 'FeaturedDetailsLightBox', component: FeaturedDetailsLightBox },
  { id: 'ReleasesDetailsLightBox', component: ReleasesDetailsLightBox },
  // TAB ROUTES
  { id: 'StoreScreen', component: StoreScreen },
  { id: 'SearchScreen', component: SearchScreen },
  { id: 'NewListingFunnel', component: NewListingFunnel },
  { id: 'ProfileNotificationsScreen', component: ProfileNotificationsScreen },
  { id: 'ProfileScreen', component: ProfileScreen },
  // SCREENS
  { id: 'BrandScreen', component: BrandScreen },
  { id: 'CategoryScreen', component: CategoryScreen },
  { id: 'ShowAllNewProducts', component: ShowAllNewProducts },
  { id: 'ShowAllBestDeals', component: ShowAllBestDeals },
  { id: 'SellerDashboardScreen', component: SellerDashboardScreen },
  // LISTING FLOW
  { id: 'NewSellItemScreen', component: NewSellItemScreen },
  { id: 'NewSellItemSizePickerScreen', component: NewSellItemSizePickerScreen },
  { id: 'NewListingPackagingScreen', component: NewListingPackagingScreen },
  { id: 'NewListingDefectsScreen', component: NewListingDefectsScreen },
  { id: 'ListingProgressScreen', component: ListingProgressScreen },
  {
    id: 'NewSellItemPricePickerScreen',
    component: NewSellItemPricePickerScreen,
  },
  { id: 'NewListingSummaryScreen', component: NewListingSummaryScreen },
  { id: 'DraftsScreen', component: DraftsScreen },
  // SELLER REGISTRATION
  { id: 'SellerRejected', component: SellerRejected },
  { id: 'SellerOnBoardingScreen', component: SellerOnBoardingScreen },
  {
    id: 'SellerRegistrationInformation',
    component: SellerRegistrationInformationScreen,
  },
  {
    id: 'SellerRegistrationAddress',
    component: SellerRegistrationAddressScreen,
  },
  {
    id: 'SellerApplicationConfirmation',
    component: SellerApplicationConfirmationScreen,
  },
  { id: 'NewListingManualScreen', component: NewListingManualScreen },
  {
    id: 'NewListingManualFinalization',
    component: NewListingManualFinalizationScreen,
  },
  {
    id: 'VerifyAccountScreen',
    component: VerifyAccountScreen,
  },
  {
    id: 'SSInfoScreen',
    component: SSInfoScreen,
  },
  {
    id: 'SSEntryScreen',
    component: SSEntryScreen,
  },
  { id: 'PhotoCaptureScreen', component: PhotoCaptureScreen },
  // PROFILE
  { id: 'PaymentDashboard', component: PaymentDashboardScreen },
  { id: 'PayoutAmountScreen', component: PayoutAmountScreen },
  { id: 'PayoutOptionsDashboard', component: ModalWrapper },
  { id: 'ProfileFavorites', component: ProfileFavoritesScreen },
  { id: 'ProfileOffersScreen', component: ProfileOffersScreen },
  { id: 'ProfileListingsScreen', component: ProfileListingsScreen },
  { id: 'ProfileOffersDetailsScreen', component: ProfileOffersDetailedScreen },
  { id: 'ProfileOrders', component: ProfileOrdersScreen },
  { id: 'OrderDetails', component: OrderDetailsScreen },
  { id: 'ListingSoldDetailsScreen', component: ListingSoldDetailsScreen },
  { id: 'NewListingDetails', component: NewListingDetailsScreen },
  { id: 'ShipmentInformation', component: ShipmentInformationScreen },
  { id: 'SellerAnalytics', component: SellerAnalyticsScreen },
  { id: 'GraphModal', component: GraphModal },
  { id: 'SellerProfileRedirect', component: SellerProfileRedirect },
  { id: 'VacationModeScreen', component: VacationModeScreen },
  { id: 'BillingAddressUpdateScreen', component: BillingAddressUpdateScreen },
  // SETTINGS
  { id: 'SettingsScreen', component: SettingsScreen },
  { id: 'EditProfileScreen', component: EditProfileScreen },
  { id: 'PaymentSettingsScreen', component: PaymentSettingsScreen },
  { id: 'NotificationSettingsScreen', component: NotificationSettingsScreen },
  { id: 'MySizesScreen', component: MySizesScreen },
  { id: 'MyBrandsScreen', component: MyBrandsScreen },
  { id: 'MyAddressesScreen', component: MyAddressesScreen },
  { id: 'PrivacyPolicy', component: PrivacyPolicyScreen },
  { id: 'TermsOfService', component: TermsOfServiceScreen },
  { id: 'MyProfileScreen', component: MyProfileScreen },
  { id: 'SellerVerificationScreen', component: SellerVerificationScreen },
  { id: 'SSNUpdateScreen', component: SSNUpdateScreen },
  { id: 'SellerIDPhotoPromptScreen', component: SellerIDPhotoPromptScreen },
  { id: 'SellerIDVerificationScreen', component: SellerIDVerificationScreen },
  // MODAL
  { id: 'StripeAgreementModal', component: StripeAgreementModal },
  { id: 'SellerTierInfoModal', component: SellerTierInfoModal },
  { id: 'SuccessScreen', component: SuccessScreen },
  { id: 'ScanCard', component: ScanCard },
  { id: 'NoInternet', component: NoInternet },
  { id: 'WalletScreen', component: WalletScreen },
  { id: 'FilterModal', component: FilterModal },
  { id: 'PayoutCardSelectionModal', component: PayoutCardSelectionModal },
];
