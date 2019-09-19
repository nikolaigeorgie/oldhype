import React, { Component } from 'react';
import { Dimensions, View, TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { TextField as TextInput } from 'react-native-material-textfield';
import { Colors, Scaled, Fonts } from '../../../../themes/index';
import styles from './styles';

const SCREEN_WIDTH = Dimensions.get('window').width;
const TEXT_FIELD_WIDTH = SCREEN_WIDTH / 1.18;

const renderOptional = () => (
  <View style={styles.optionalContainer}>
    <Text style={styles.optionalText}>Optional</Text>
  </View>
);

class MaterialTextField extends Component {
  renderTag() {
    if (this.props.isOrderNumber && this.props.value) {
      return <Text style={styles.hashTag}>#</Text>;
    }
    return <View />;
  }

  renderMarginLeft() {
    if (this.props.textCenter) {
      return 0;
    }
    return Scaled.screen.width * 0.035;
  }

  renderTextAlign() {
    if (this.props.textCenter) {
      return 'center';
    }
    return 'left';
  }

  renderWarningText() {
    return this.props.warningText ? (
      <Text style={styles.warningText}>{this.props.warningText}</Text>
    ) : (
      <View />
    );
  }

  renderLabel() {
    return (
      <View style={styles.labelContainer}>
        <Text
          style={[styles.labelText, this.props.disabled && styles.disabledText]}
        >
          {this.props.label}
        </Text>
      </View>
    );
  }

  render() {
    return (
      <View
        style={[
          styles.textFieldContainer,
          {
            marginBottom: this.props.marginBottom,
            marginTop: this.props.marginTop,
            width: '100%',
          },
        ]}
      >
        <View style={styles.textFieldContentContainer}>
          {this.renderTag()}
          {this.props.label && this.renderLabel()}
          <TextInput
            onFocus={this.props.onFocus}
            placeholder={this.props.placeholder}
            tintColor={this.props.isDark ? Colors.charcoal : 'black'}
            autoFocus={this.props.autoFocus}
            isEditable={false}
            value={this.props.value}
            editable={this.props.editable && !this.props.disabled} // TODO disabled also changes the text color, where as editable simply enables/disables text input
            placeholderTextColor={
              this.props.isDark
                ? '#rgba(255, 255, 255, 0.4)'
                : 'rgba(0, 0, 0, 0.2)'
            }
            lineWidth={this.props.lineWidth}
            activeLineWidth={this.props.activeLineWidth}
            labelHeight={this.props.labelHeight}
            containerStyle={[
              this.props.containerStyle,
              {
                height: this.props.height,
                flex: this.props.flex,
                backgroundColor: this.props.isDark
                  ? Colors.blackTransparent
                  : '#fff',
                shadowColor: this.props.isDark ? '#fff' : '#000',
                justifyContent: 'center',
                borderRadius: this.props.borderRadius,
                shadowOffset: {
                  width: 0.5,
                  height: 2.5,
                },
                shadowRadius: 4.0,
                shadowOpacity: this.props.hasShadow ? 0.2 : 0.0,
                width: this.props.width,
              },
              this.props.errorFeedback && {
                borderWidth: 1,
                borderColor: Colors.red,
              },
            ]}
            style={[
              this.props.style,
              {
                alignSelf: 'center',
                fontSize: this.props.fontSize,
                height: 38,
                color: this.props.isDark ? 'white' : this.props.fontColor,
                marginLeft: this.renderMarginLeft(),
                fontFamily: this.props.fontFamily,
                textAlign: this.renderTextAlign(),
              },
              this.props.disabled && styles.disabledText,
            ]}
            label=""
            onChangeText={text => this.props.onChangeText(text)}
            keyboardType={this.props.keyboardType}
            secureTextEntry={this.props.secureTextEntry}
            returnKeyType={this.props.returnKeyType}
            autoCorrect={this.props.autoCorrect}
            autoCapitalize={this.props.autoCapitalize}
            onSubmitEditing={this.props.onSubmitEditing}
            keyboardAppearance="dark"
            ref={this.props.refInner}
            maxLength={this.props.maxLength}
            multiline={this.props.multiline}
            enablesReturnKeyAutomatically
          />
          {this.props.optional && !this.props.value && renderOptional()}
          {this.props.rightImage && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                height: '100%',
                justifyContent: 'center',
                right: 30,
              }}
              hitSlop={{ left: 25, right: 25, top: 25, bottom: 25 }}
              disabled={
                !(this.props.value.length && this.props.value.length > 0)
              }
              onPress={this.props.onPressIcon}
            >
              <Image
                source={this.props.rightImage}
                style={[
                  {
                    position: 'absolute',
                    height: 15,
                    width: 15,
                    alignSelf: 'center',
                  },
                  {
                    tintColor:
                      this.props.value.length && this.props.value.length > 0
                        ? this.props.rightImageTintedColor
                        : this.props.rightImageShadedColor,
                  },
                ]}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
        {this.renderWarningText()}
      </View>
    );
  }
}

MaterialTextField.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  isDark: PropTypes.bool,
  placeholder: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  editable: PropTypes.bool,
  fontSize: PropTypes.number,
  onChangeText: PropTypes.func,
  value: PropTypes.string,
  keyboardType: PropTypes.oneOf([
    'default',
    'numeric',
    'email-address',
    'phone-pad',
  ]),
  flex: PropTypes.number,
  rightImage: PropTypes.number,
  marginBottom: PropTypes.number,
  onPressIcon: PropTypes.func,
  secureTextEntry: PropTypes.bool,
  returnKeyType: PropTypes.string,
  autoCorrect: PropTypes.bool,
  autoCapitalize: PropTypes.string,
  onSubmitEditing: PropTypes.func,
  warningText: PropTypes.string,
  isOrderNumber: PropTypes.bool,
  autoFocus: PropTypes.bool,
  onFocus: PropTypes.func,
  style: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ),
  containerStyle: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ),
  labelHeight: PropTypes.number,
  lineWidth: PropTypes.number,
  activeLineWidth: PropTypes.number,
  rightImageTintedColor: PropTypes.string,
  rightImageShadedColor: PropTypes.string,
  fontFamily: PropTypes.string,
  hasShadow: PropTypes.bool,
  textCenter: PropTypes.bool,
  multiline: PropTypes.bool,
  fontColor: PropTypes.string,
  refInner: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  maxLength: PropTypes.number,
  marginTop: PropTypes.number,
  borderRadius: PropTypes.number,
  marginLeft: PropTypes.number,
  label: PropTypes.string,
  disabled: PropTypes.bool,
  optional: PropTypes.bool,
  errorFeedback: PropTypes.bool,
};

MaterialTextField.defaultProps = {
  width: TEXT_FIELD_WIDTH,
  isDark: false,
  placeholder: '',
  editable: true,
  fontSize: Scaled.fontSize.h9,
  onChangeText: () => {},
  value: '',
  keyboardType: 'default',
  height: 45,
  flex: 0,
  rightImage: null,
  marginBottom: 0,
  onPressIcon: null,
  secureTextEntry: false,
  returnKeyType: 'default',
  autoCorrect: true,
  autoCapitalize: 'sentences',
  onSubmitEditing: null,
  warningText: '',
  isOrderNumber: false,
  autoFocus: false,
  onFocus: () => {},
  style: {},
  containerStyle: {},
  labelHeight: 0,
  lineWidth: 0,
  activeLineWidth: 0,
  rightImageShadedColor: 'rgba(0, 0, 0, 0.2)',
  rightImageTintedColor: 'rgba(0, 0, 0, 1)',
  fontFamily: Fonts.type.light,
  hasShadow: true,
  textCenter: false,
  multiline: false,
  fontColor: 'black',
  refInner: '',
  maxLength: null,
  marginTop: 0,
  borderRadius: 10,
  marginLeft: Scaled.screen.width * 0.04,
  label: null,
  disabled: false,
  optional: false,
  errorFeedback: false,
};

export default MaterialTextField;
