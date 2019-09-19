import React, { PureComponent } from 'react';
import { View, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import CheckMarkButton from '../../../components/Base/Buttons/CheckMarkButton';
import OtherTextPanel from './OtherTextPanel';
import Images from '../../../themes/Images';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';

const defects = [
  'No Defects',
  'Yellow/Fading',
  'Tearing',
  'Stains',
  'Factory Flaws',
  'Discoloration',
  'Other',
];

const CALLBACK_FOR_NAVIGATION = 100;

class NewListingDefectsScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      nextButtonEnabled: false,
      defectsSelected: [false, false, false, false, false, false, false],
      otherText: '',
      otherButtonText: 'Other...',
      otherPanelVisibility: false,
    };
    this.updateDefectSelection = this.updateDefectSelection.bind(this);
    this.navigateToPackaging = this.navigateToPackaging.bind(this);
    this.showOtherTextField = this.showOtherTextField.bind(this);
    this.submitOtherTextInput = this.submitOtherTextInput.bind(this);
    this.registerDefects = this.registerDefects.bind(this);
    this.popBack = this.popBack.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingDefectsScreen');
    setTimeout(this.registerDefects, CALLBACK_FOR_NAVIGATION);
  }

  registerDefects() {
    if (this.props.newListing && this.props.newListing.defects) {
      this.props.newListing.defects.map(x => {
        const index = defects.indexOf(x);
        return this.updateDefectSelection(index);
      });
    }
  }

  updateDefectSelection(index) {
    let defectsSelected = this.state.defectsSelected.slice();
    defectsSelected[index] = !defectsSelected[index];

    if (defectsSelected[index] && index !== 0) {
      defectsSelected[0] = false;
    } else if (index === 0 && defectsSelected[index]) {
      defectsSelected = defectsSelected.map(
        (value, currentIndex) => currentIndex === 0,
      );
    }

    const nextButtonEnabled = defectsSelected.some(bool => bool === true);
    this.setState({ defectsSelected, nextButtonEnabled });
  }

  showOtherTextField() {
    this.setState({ otherPanelVisibility: true });
  }

  submitOtherTextInput() {
    let otherButtonText =
      this.state.otherText === '' ? 'Other...' : this.state.otherText;
    if (otherButtonText.length > 15) {
      otherButtonText = `${otherButtonText.slice(0, 15)}...`;
    }

    // this disables checkmark if the textInput is blank
    if (otherButtonText === 'Other...') {
      const defectsSelected = this.state.defectsSelected.slice();
      defectsSelected[6] = false;
      this.setState({ defectsSelected });
    } else {
      this.updateDefectSelection(6);
    }

    this.setState({ otherPanelVisibility: false, otherButtonText });
    Keyboard.dismiss();
  }

  navigateToPackaging() {
    const product = { ...this.props.product };
    const newListing = { ...this.props.newListing };
    const defectsArray = [];
    let customDefect = '';

    // if item has defects, or any custom defects, pass it in the newListing object
    this.state.defectsSelected.forEach((item, index) => {
      if (item === true && index <= 5) {
        defectsArray.push(defects[index]);
      }
    });

    if (this.state.defectsSelected[6]) {
      customDefect = this.state.otherText;
    }
    newListing.defectsArray = defectsArray;
    newListing.customDefect = customDefect;

    if (
      this.props.newListing &&
      this.props.newListing.id &&
      !newListing.defectsArray.includes('No Defects')
    ) {
      newListing.userPhotos.push(
        { title: 'Defect', base64: 'Defect', url: 'Defect' },
        { title: 'Defect', base64: 'Defect', url: 'Defect' },
        { title: 'Defect', base64: 'Defect', url: 'Defect' },
      );
    }
    return Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingPackagingScreen,
        passProps: { product: newListing },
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
          title="Product Defects?"
          isWhite={false}
          leftImage={Images.backArrowIcon}
          onPressLeft={this.popBack}
        />
        <View style={styles.mainContainer}>
          <View style={styles.buttonContainer}>
            <CheckMarkButton
              text={defects[0]}
              isSelected={this.state.defectsSelected[0]}
              onPress={() => this.updateDefectSelection(0)}
            />
            <CheckMarkButton
              text={defects[1]}
              isSelected={this.state.defectsSelected[1]}
              onPress={() => this.updateDefectSelection(1)}
            />
            <CheckMarkButton
              text={defects[2]}
              isSelected={this.state.defectsSelected[2]}
              onPress={() => this.updateDefectSelection(2)}
            />
            <CheckMarkButton
              text={defects[3]}
              isSelected={this.state.defectsSelected[3]}
              onPress={() => this.updateDefectSelection(3)}
            />
            <CheckMarkButton
              text={defects[4]}
              isSelected={this.state.defectsSelected[4]}
              onPress={() => this.updateDefectSelection(4)}
            />
            <CheckMarkButton
              text={defects[5]}
              isSelected={this.state.defectsSelected[5]}
              onPress={() => this.updateDefectSelection(5)}
            />
            <CheckMarkButton
              text={this.state.otherButtonText}
              isSelected={this.state.defectsSelected[6]}
              onPress={this.showOtherTextField}
            />
          </View>
          <View style={styles.nextButtonContainer}>
            <WhiteButton
              text="NEXT"
              onPress={this.navigateToPackaging}
              disabled={!this.state.nextButtonEnabled}
            />
          </View>
        </View>
        <OtherTextPanel
          onChangeText={otherText => this.setState({ otherText })}
          otherText={this.state.otherText}
          onSubmitPress={this.submitOtherTextInput}
          modalVisibility={this.state.otherPanelVisibility}
          closeModal={() => this.setState({ otherPanelVisibility: false })}
          isEnabled={this.state.defectsSelected[6]}
        />
      </View>
    );
  }
}

NewListingDefectsScreen.propTypes = {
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
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default NewListingDefectsScreen;
