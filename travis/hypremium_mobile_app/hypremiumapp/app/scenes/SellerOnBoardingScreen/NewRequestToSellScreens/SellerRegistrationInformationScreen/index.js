import React, { PureComponent } from 'react';
import {
  View,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
  TouchableOpacity,
} from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';
import LottiePerson from '../../../../components/Lottie/PersonAnimation';
import { Images, Fonts, Scaled } from '../../../../themes';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import Fixtures from '../../../../lib/utils/Fixtures';
import PickerButton from '../../../../components/Base/Buttons/PickerButton';
import DateModalPicker from '../../../../components/Base/Modals/DateModalPicker';
import styles from './styles';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import {
  formatPhoneNumber,
  unformatPhoneNumber,
} from '../../../../lib/utils/StringFormattingUtils';

const minimumDate = new Date('1/1/1900');
const maximumDate = new Date();

const TEXT_FIELD_HEIGHT = Scaled.screen.width * 0.14;
const TEXT_FIELD_MARGIN_BOTTOM = Scaled.screen.width * 0.05;

class SellerRegistrationInformationScreen extends PureComponent {
  constructor(props) {
    super(props);

    const currentDate = new Date();

    this.state = {
      legalName: props.user.data.fullName,
      gender: '',
      dateOfBirth: new Date(
        currentDate.setFullYear(currentDate.getFullYear() - 13),
      ),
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

  nextPressed() {
    if (this.formComplete()) {
      const { legalName, gender, dateOfBirth, phoneNumber } = this.state;
      const { accessedFromProfile } = this.props;
      const userInformation = {
        userId: this.props.user.data.uuid,
        legalName,
        gender: gender === 'Male' ? 1 : 2,
        dateOfBirth,
        phoneNumber: `+1${phoneNumber}`,
      };

      NavigationActions.requestToSellAddress({
        userInformation,
        accessedFromProfile,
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
      this.state.legalName.length > 0 &&
      this.state.gender !== 'Gender' &&
      this.state.phoneNumber.length === 10 &&
      this.state.dateWarningText === ''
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

  formatDate() {
    return moment(this.state.dateOfBirth).format('MMMM Do, YYYY');
  }

  render() {
    return (
      <View style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <KeyboardAwareScrollView
            contentContainerStyle={styles.textFieldsContainer}
            keyboardDismissMode="interactive"
          >
            <View style={styles.container}>
              <SettingsCustomNavBar
                title="Request to Sell"
                isWhite={false}
                marginTop={Scaled.navBarOffset}
                leftImage={Images.backArrowIcon}
                top={0}
                onPressLeft={NavigationActions.pop}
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
                  onClose={() => this.setState({ genderModalVisible: false })}
                  showPicker={this.state.genderModalVisible}
                  fixtures={Fixtures.getGenderAbbreviations()}
                  placeholder="Gender"
                  matchMaterialLook
                />
                <Text style={styles.headerText}>Date Of Birth</Text>
                <TouchableOpacity onPress={this.showDateOfBirthModal}>
                  <MaterialTextField
                    autoCorrect={false}
                    refInner="dateOfBirthFieldRef"
                    marginBottom={TEXT_FIELD_MARGIN_BOTTOM}
                    height={TEXT_FIELD_HEIGHT}
                    fontFamily={Fonts.type.medium}
                    editable={false}
                    value={this.formatDate()}
                    warningText={this.state.dateWarningText}
                  />
                </TouchableOpacity>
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
              <DateModalPicker
                date={this.state.dateOfBirth}
                onValueChange={this.onChangeDate}
                showPicker={this.state.dateOfBirthModalVisible}
                onClose={() =>
                  this.setState({ dateOfBirthModalVisible: false })
                }
                minimumDate={minimumDate}
                maximumDate={maximumDate}
              />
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
};

export default connect(
  mapStateToProps,
  null,
)(SellerRegistrationInformationScreen);
