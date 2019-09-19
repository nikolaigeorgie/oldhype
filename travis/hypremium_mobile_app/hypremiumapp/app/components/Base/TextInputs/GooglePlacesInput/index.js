import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Image, Text } from 'react-native';
import { connect } from 'react-redux';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import darkStyles from './darkStyles';
import whiteStyles from './whiteStyles';
import { Images } from '../../../../themes';

class GooglePlacesInput extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      googleStreetNumber: '',
      googleRoute: '',
      googleCity: '',
      googleState: '',
      googleZip: '',
    };

    this.styles = props.isDark ? darkStyles : whiteStyles;
    this.registerInputRef = this.registerInputRef.bind(this);
  }

  saveAddress(data) {
    const result = {};
    data.address_components.forEach(component => {
      if (component.types[0] === 'administrative_area_level_1') {
        result[component.types[0]] = component.short_name;
      } else {
        result[component.types[0]] = component.long_name;
      }
    });

    const {
      street_number: googleStreetNumber,
      route: googleRoute,
      locality: googleCity,
      administrative_area_level_1: googleState,
      postal_code: googleZip,
    } = result;

    this.setState({
      googleStreetNumber,
      googleRoute,
      googleCity,
      googleState,
      googleZip,
    });

    const userData = {
      userId: this.props.userId,
      googleStreetNumber: this.state.googleStreetNumber,
      googleRoute: this.state.googleRoute,
      googleCity: this.state.googleCity,
      googleState: this.state.googleState,
      googleZip: this.state.googleZip,
    };

    this.props.setGoogleAddress(userData);
  }

  focusInput() {
    this.googleInput.triggerFocus();
  }

  registerInputRef(ref) {
    this.googleInput = ref;
  }

  renderStyling() {
    return this.props.isDark ? darkStyles : whiteStyles;
  }

  renderSearchIcon() {
    return <Image source={Images.searchIcon} style={this.styles.searchIcon} />;
  }

  render() {
    return (
      <GooglePlacesAutocomplete
        placeholder="Enter your Address"
        minLength={1}
        autoFocus={false}
        ref={this.registerInputRef}
        textInputProps={{ autoCorrect: false, keyboardAppearance: 'dark' }}
        enablePoweredByContainer={false}
        returnKeyType="search"
        listViewDisplayed="auto"
        fetchDetails
        renderDescription={row => <Text>{row.description}</Text>}
        onPress={(data, details = null) => {
          this.saveAddress(details);
        }}
        getDefaultValue={() => ''}
        query={{
          key: 'AIzaSyDzy11GopJSJbI4RdTu-S5Ir_dXzq7mRcM',
          language: 'en',
        }}
        styles={this.renderStyling()}
        renderRightButton={this.renderSearchIcon}
      />
    );
  }
}

GooglePlacesInput.propTypes = {
  setGoogleAddress: PropTypes.func,
  isDark: PropTypes.bool,
  userId: PropTypes.string.isRequired,
};

GooglePlacesInput.defaultProps = {
  setGoogleAddress: null,
  isDark: false,
};

const mapStateToProps = state => ({
  userId: state.user.data.uuid,
});

export default connect(
  mapStateToProps,
  null,
  null,
  { withRef: true },
)(GooglePlacesInput);
