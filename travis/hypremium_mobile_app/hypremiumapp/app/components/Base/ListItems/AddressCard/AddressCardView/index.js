import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View, Text, Animated } from 'react-native';
import { Images } from '../../../../../themes';
import ImageButton from '../../../Buttons/ImageButton';
import darkStyles from '../darkStyles';
import whiteStyles from '../whiteStyles';

class AddressCardView extends PureComponent {
  constructor(props) {
    super(props);
    this.themedStyling = props.isDark ? darkStyles : whiteStyles;
  }

  render() {
    const { item, callback, selected } = this.props;

    return (
      <Animated.View
        style={{
          right: this.props.right,
          height: this.props.height,
          overflow: 'hidden',
          marginTop: this.props.marginTop,
        }}
      >
        <TouchableOpacity
          style={this.themedStyling.addressEntry}
          onPress={() => callback(item)}
        >
          <View style={this.themedStyling.contentContainer}>
            <View style={this.themedStyling.addressContainer}>
              <Text style={this.themedStyling.addressHeader}>
                {this.props.labelText}
              </Text>
              <Text style={this.themedStyling.addressText}>
                {item.addressee}
              </Text>
              <Text style={this.themedStyling.addressText}>
                {item.street_address}
              </Text>
              <Text style={this.themedStyling.addressText}>
                {`${item.city}, ${item.state}, ${item.zip}`}
              </Text>
            </View>
          </View>
          <View style={this.themedStyling.buttonsContainer}>
            <ImageButton
              onPress={this.props.changeDefaultAddress}
              image={selected ? Images.starIconFilled : Images.starIconOutline}
              style={this.themedStyling.buttonIcon}
              loading={this.props.loading}
            />
            <ImageButton
              onPress={this.props.editAddress}
              image={Images.editIcon}
              style={this.themedStyling.buttonIcon}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
}

AddressCardView.propTypes = {
  loading: PropTypes.bool,
  item: PropTypes.shape({
    label: PropTypes.string,
    addressee: PropTypes.string,
    street_address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.number,
  }).isRequired,
  callback: PropTypes.func.isRequired,
  isDark: PropTypes.bool.isRequired,
  right: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  height: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  marginTop: PropTypes.shape({
    marginTop: PropTypes.number,
  }).isRequired,
  selected: PropTypes.bool.isRequired,
  changeDefaultAddress: PropTypes.func.isRequired,
  editAddress: PropTypes.func.isRequired,
  labelText: PropTypes.string.isRequired,
};

AddressCardView.defaultProps = {
  loading: false,
};

export default AddressCardView;
