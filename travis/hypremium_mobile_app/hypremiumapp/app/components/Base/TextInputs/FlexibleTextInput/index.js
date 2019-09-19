import React, { Component } from 'react';
import { View, TextInput, Text } from 'react-native';
import PropTypes from 'prop-types';
import Scaled from '../../../../themes/Scaled';
import styles from './styles';

const LINE_HEIGHT = 35;
const PADDING_VERTICAL = 15;

class FlexibleTextInput extends Component {
  renderHashtag() {
    if (this.props.isOrderNumber && this.props.value) {
      return <Text style={styles.hashTag}># </Text>;
    }
    return <View />;
  }

  renderOptional() {
    if (this.props.optional && !this.props.value) {
      return <Text style={styles.optional}>(Optional)</Text>;
    }
    return <View />;
  }

  renderCharacterCount() {
    if (this.props.characterCount) {
      const current = this.props.value.length;
      return (
        <Text style={styles.characterCount}>
          {current} / {this.props.maxLength}
        </Text>
      );
    }
    return <View />;
  }

  render() {
    const TEXT_INPUT_HEIGHT = this.props.numberOfLines * LINE_HEIGHT;

    return (
      <View>
        <View
          style={[
            styles.textFieldContainer,
            {
              height: TEXT_INPUT_HEIGHT + PADDING_VERTICAL,
              paddingLeft:
                this.props.isOrderNumber && this.props.value ? 25 : 15,
            },
          ]}
        >
          {this.renderHashtag()}
          <TextInput
            {...this.props}
            style={[
              styles.textInput,
              {
                height: TEXT_INPUT_HEIGHT,
                fontFamily: this.props.fontFamily,
                color: this.props.fontColor,
                fontSize: this.props.fontSize,
              },
            ]}
            placeholderTextColor={this.props.placeholderTextColor}
            numberOfLines={this.props.numberOfLines}
            maxLength={this.props.maxLength}
            multiline={this.props.multiline}
          />
          {this.renderOptional()}
        </View>
        {this.renderCharacterCount()}
      </View>
    );
  }
}

FlexibleTextInput.propTypes = {
  multiline: PropTypes.bool,
  numberOfLines: PropTypes.number,
  fontFamily: PropTypes.string,
  fontColor: PropTypes.string,
  fontSize: PropTypes.number,
  placeholderTextColor: PropTypes.string,
  maxLength: PropTypes.number,
  isOrderNumber: PropTypes.bool,
  value: PropTypes.string,
  optional: PropTypes.bool,
  characterCount: PropTypes.bool,
};

FlexibleTextInput.defaultProps = {
  multiline: true,
  numberOfLines: 3,
  fontFamily: 'Avenir-Medium',
  fontColor: '#4A4A4A',
  fontSize: Scaled.fontSize.h11,
  placeholderTextColor: 'rgba(0, 0, 0, 0.2)',
  maxLength: 250,
  isOrderNumber: false,
  value: '',
  optional: false,
  characterCount: false,
};

export default FlexibleTextInput;
