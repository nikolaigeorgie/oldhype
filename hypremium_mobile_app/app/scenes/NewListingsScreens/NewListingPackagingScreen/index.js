import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import { Images, Scaled } from '../../../themes';
import CheckMarkButton from '../../../components/Base/Buttons/CheckMarkButton';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';

const packagingOptions = ['All Packaging', 'Damaged Packaging', 'No Packaging'];
const tagOptions = ['All Tags', 'No Tags'];
const CALLBACK_FOR_NAVIGATION = 100;

class NewListingPackagingScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      nextButtonEnabled: false,
      packagingSelected: [false, false, false],
      tagsSelected: [false, false],
    };
    this.navigateToPricePicker = this.navigateToPricePicker.bind(this);
    this.updateTagSelection = this.updateTagSelection.bind(this);
    this.updatePackagingSelection = this.updatePackagingSelection.bind(this);
    this.preselectFromDrafts = this.preselectFromDrafts.bind(this);
    this.popBack = this.popBack.bind(this);
  }

  componentDidMount() {
    setTimeout(this.preselectFromDrafts, CALLBACK_FOR_NAVIGATION);
    trackScreenView('NewListingPackagingScreen');
  }

  preselectFromDrafts() {
    if (!this.props.newListing) return;
    const { packaging, tags } = this.props.newListing;
    if (packaging) {
      const index = packagingOptions.indexOf(packaging);
      this.updatePackagingSelection(index);
    }
    if (tags !== undefined) {
      if (tags) {
        return this.updateTagSelection(0);
      }
      return this.updateTagSelection(1);
    }
    return null;
  }

  updatePackagingSelection(index) {
    const packagingSelected = this.state.packagingSelected.slice();

    packagingSelected.forEach((item, currentIndex) => {
      packagingSelected[currentIndex] = currentIndex === index;
    });

    const nextButtonEnabled =
      packagingSelected.some(bool => bool === true) &&
      this.state.tagsSelected.some(bool => bool === true);

    this.setState({ packagingSelected, nextButtonEnabled });
  }

  updateTagSelection(index) {
    const tagsSelected = this.state.tagsSelected.slice();

    tagsSelected.forEach((item, currentIndex) => {
      tagsSelected[currentIndex] = currentIndex === index;
    });

    const nextButtonEnabled =
      this.state.packagingSelected.some(bool => bool === true) &&
      tagsSelected.some(bool => bool === true);

    this.setState({ tagsSelected, nextButtonEnabled });
  }

  navigateToPricePicker() {
    const product = { ...this.props.product };
    const newListing = this.props.newListing
      ? { ...this.props.newListing }
      : {};
    const tags = tagOptions[this.state.tagsSelected.indexOf(true)];
    const packaging =
      packagingOptions[this.state.packagingSelected.indexOf(true)];
    newListing.tags = tags === 'All Tags';
    newListing.packaging = packaging;

    if (
      (this.props.newListing && !this.props.newListing.id) ||
      !this.props.newListing
    ) {
      if (newListing.tags) {
        newListing.userPhotos.push({
          title: 'Tags',
          base64: 'Tags',
          url: 'Tags',
        });
      } else if (newListing.packaging !== 'No Packaging') {
        newListing.userPhotos.push({
          title: 'Packaging',
          base64: 'Packaging',
          url: 'Packaging',
        });
      }
    }

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewSellItemPricePickerScreen,
        passProps: {
          product,
          newListing,
          accessedFromProfile: this.props.accessedFromProfile,
          accessedFromProduct: this.props.accessedFromProduct,
          listingDetailsInProfile: this.props.listingDetailsInProfile,
          isDraft: this.props.isDraft,
          isManual: this.props.isManual,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <View style={styles.container}>
        <SettingsCustomNavBar
          title="Packaging Condition"
          isWhite={false}
          leftImage={Images.backArrowIcon}
          onPressLeft={this.popBack}
          isPushingContentDown
          marginTop={Scaled.navBarOffset}
        />
        <View style={styles.mainContainer}>
          <View style={styles.buttonContainer}>
            <CheckMarkButton
              text={tagOptions[0]}
              isSelected={this.state.tagsSelected[0]}
              onPress={() => this.updateTagSelection(0)}
            />
            <CheckMarkButton
              text={tagOptions[1]}
              isSelected={this.state.tagsSelected[1]}
              onPress={() => this.updateTagSelection(1)}
            />
            <View style={{ height: '8%' }} />
            <CheckMarkButton
              text={packagingOptions[0]}
              isSelected={this.state.packagingSelected[0]}
              onPress={() => this.updatePackagingSelection(0)}
            />
            <CheckMarkButton
              text={packagingOptions[1]}
              isSelected={this.state.packagingSelected[1]}
              onPress={() => this.updatePackagingSelection(1)}
            />
            <CheckMarkButton
              text={packagingOptions[2]}
              isSelected={this.state.packagingSelected[2]}
              onPress={() => this.updatePackagingSelection(2)}
            />
          </View>
          <View style={styles.nextButtonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToPricePicker}
              disabled={!this.state.nextButtonEnabled}
            />
          </View>
        </View>
      </View>
    );
  }
}

NewListingPackagingScreen.propTypes = {
  listingDetailsInProfile: PropTypes.string,
  product: PropTypes.shape({
    category: PropTypes.string,
    name: PropTypes.string,
    id: PropTypes.number,
    photos: PropTypes.arrayOf(PropTypes.string),
    products: PropTypes.array,
    sku: PropTypes.string,
  }).isRequired,
  newListing: PropTypes.shape({
    size: PropTypes.string.isRequired,
    isNew: PropTypes.bool.isRequired,
    id: PropTypes.number,
    defects: PropTypes.arrayOf(PropTypes.bool),
    tags: PropTypes.bool,
    packaging: PropTypes.string,
  }).isRequired,
  accessedFromProfile: PropTypes.bool,
  accessedFromProduct: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  isDraft: PropTypes.bool,
  isManual: PropTypes.bool,
};

NewListingPackagingScreen.defaultProps = {
  listingDetailsInProfile: '',
  isDraft: false,
  accessedFromProfile: false,
  accessedFromProduct: false,
  isManual: false,
};

export default NewListingPackagingScreen;
