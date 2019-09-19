import React, { PureComponent } from 'react';
import {
  View,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';
import LottiePerson from '../../../../components/Lottie/PersonAnimation';
import { Images, Fonts, Scaled } from '../../../../themes';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import Fixtures from '../../../../lib/utils/Fixtures';
import PickerButton from '../../../../components/Base/Buttons/PickerButton';
import DatePickerButton from '../../../../components/Base/Buttons/DatePickerButton';
import styles from './styles';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import {
  formatPhoneNumber,
  unformatPhoneNumber,
  checkLegalName,
} from '../../../../lib/utils/StringFormattingUtils';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

const currentDate = new Date();
const maximumDate = new Date(
  currentDate.setFullYear(currentDate.getFullYear() - 13),
);
const minimumDate = new Date(
  currentDate.setFullYear(currentDate.getFullYear() - 100),
);

const TEXT_FIELD_HEIGHT = Scaled.screen.width * 0.14;
const TEXT_FIELD_MARGIN_BOTTOM = Scaled.screen.width * 0.05;

class SellerRegistrationInformationScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      legalName: props.user.data.fullName,
      gender: '',
      dateOfBirth: '',
      dateWarningText: '',
      phoneNumber: props.user.data.phoneNumber
        ? props.user.data.phoneNumber.slice(2)
        : '',
      loading: false,
      genderModalVisible: false,
      dateOfBirthModalVisible: false,
    };

    this.showGenderModal = this.showGenderModal.bind(this);
    this.onChangePhoneNumber = this.onChangePhoneNumber.bind(this);
    this.nextPressed = this.nextPressed.bind(this);
    this.onChangeDate = this.onChangeDate.bind(this);
    this.onChangeLegalFullName = this.onChangeLegalFullName.bind(this);
    this.showDateOfBirthModal = this.showDateOfBirthModal.bind(this);
    this.hideDateOfBirthModal = this.hideDateOfBirthModal.bind(this);
    this.popBack = this.popBack.bind(this);
    this.checkLegalName = this.checkLegalName.bind(this);
  }

  onChangeLegalFullName(legalName) {
    this.setState({ legalName });
  }

  onChangePhoneNumber(number) {
    let phoneNumber = unformatPhoneNumber(number).slice(0, 10);
    if (number.length === 5) {
      phoneNumber = phoneNumber.slice(0, 2);
    }

    this.setState({ phoneNumber });
  }

  onChangeDate(dateOfBirth) {
    const diffOfYears = moment(moment()).diff(dateOfBirth, 'years');
    const dateWarningText =
      diffOfYears < 13 ? 'You must be 13 years old to be a seller' : '';

    this.setState({ dateOfBirth, dateWarningText });
  }

  checkLegalName() {
    const { legalName } = this.state;
    return checkLegalName(legalName).isValid;
  }

  nextPressed() {
    if (this.formComplete()) {
      const { legalName, gender, dateOfBirth, phoneNumber } = this.state;
      const { accessedFromProfile } = this.props;

      let digitGender;
      if (gender === '') {
        digitGender = 3;
      } else if (gender === 'Male') {
        digitGender = 1;
      } else {
        digitGender = 2;
      }

      const userInformation = {
        userId: this.props.user.data.uuid,
        legalName,
        gender: digitGender,
        dateOfBirth,
        phoneNumber: `+1${phoneNumber}`,
      };

      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.SellerRegistrationAddress,
          options: { bottomTabs: { visible: false } },
          passProps: {
            userInformation,
            accessedFromProfile,
          },
        },
      });
    } else {
      Alert.alert(
        'Request to Sell',
        'Please fill out all required fields first.',
      );
    }
  }

  formComplete() {
    return (
      this.checkLegalName() &&
      this.state.legalName.length > 0 &&
      this.state.phoneNumber.length === 10 &&
      this.state.dateWarningText === '' &&
      this.state.dateOfBirth !== ''
    );
  }

  showGenderModal() {
    Keyboard.dismiss();
    this.setState({ genderModalVisible: true });
  }

  showDateOfBirthModal() {
    this.setState({ dateOfBirthModalVisible: true });
    Keyboard.dismiss();
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  hideDateOfBirthModal() {
    this.setState({ dateOfBirthModalVisible: false });
  }

  render() {
    return (
      <View style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <KeyboardAwareScrollView
            contentContainerStyle={styles.textFieldsContainer}
            keyboardDismissMode="interactive"
            contentInsetAdjustmentBehavior="never"
          >
            <View style={styles.container}>
              <SettingsCustomNavBar
                title="Request to Sell"
                isWhite={false}
                marginTop={Scaled.navBarOffset}
                leftImage={Images.backArrowIcon}
                onPressLeft={this.popBack}
              />
              <LottiePerson />
              <View style={styles.contentContainer}>
                <Text style={styles.headerText}>Full Legal Name</Text>
                <MaterialTextField
                  marginBottom={TEXT_FIELD_MARGIN_BOTTOM}
                  height={TEXT_FIELD_HEIGHT}
                  autoCorrect={false}
                  fontFamily={Fonts.type.medium}
                  value={this.state.legalName}
                  onChangeText={this.onChangeLegalFullName}
                  returnKeyType="next"
                  onSubmitEditing={this.showGenderModal}
                />
                <Text style={styles.headerText}>Gender</Text>
                <PickerButton
                  onPress={this.showGenderModal}
                  value={this.state.gender}
                  isGenderSelection
                  onValueChange={item => this.setState({ gender: item })}
                  onClose={() =>
                    this.setState({
                      genderModalVisible: false,
                    })
                  }
                  showPicker={this.state.genderModalVisible}
                  fixtures={Fixtures.getGenderAbbreviations()}
                  placeholder="Gender"
                  matchMaterialLook
                />
                <Text style={styles.headerText}>Date Of Birth</Text>
                <DatePickerButton
                  onPress={this.showDateOfBirthModal}
                  date={this.state.dateOfBirth}
                  onValueChange={this.onChangeDate}
                  onClose={this.hideDateOfBirthModal}
                  showPicker={this.state.dateOfBirthModalVisible}
                  placeholder="Date of Birth"
                  minimumDate={minimumDate}
                  maximumDate={maximumDate}
                />
                <Text style={styles.headerText}>Phone Number</Text>
                <MaterialTextField
                  autoCorrect={false}
                  refInner="phoneNumberFieldRef"
                  keyboardType="phone-pad"
                  marginBottom={TEXT_FIELD_MARGIN_BOTTOM}
                  height={TEXT_FIELD_HEIGHT}
                  fontFamily={Fonts.type.medium}
                  value={formatPhoneNumber(this.state.phoneNumber)}
                  onChangeText={this.onChangePhoneNumber}
                  returnKeyType="next"
                  maxLength={14}
                  placeholder="Phone Number"
                  onSubmitEditing={this.nextPressed}
                />
                <View style={styles.buttonContainer}>
                  <WhiteButton
                    text="NEXT"
                    onPress={this.nextPressed}
                    isLoading={this.state.loading}
                    disabled={!this.formComplete()}
                  />
                </View>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </TouchableWithoutFeedback>
      </View>
    );
  }
}

const mapStateToProps = state => ({
  user: state.user,
});

SellerRegistrationInformationScreen.propTypes = {
  user: PropTypes.shape({
    data: PropTypes.shape({
      email: PropTypes.string.isRequired,
      fullName: PropTypes.string.isRequired,
      uuid: PropTypes.string.isRequired,
      phoneNumber: PropTypes.string.isRequired,
    }),
  }).isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default connect(
  mapStateToProps,
  null,
)(SellerRegistrationInformationScreen);
