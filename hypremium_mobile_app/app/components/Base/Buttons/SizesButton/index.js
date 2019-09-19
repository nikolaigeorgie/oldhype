import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../themes/index';
import styles from './styles';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall';

class SizesButton extends Component {
  buttonText() {
    if (this.props.lowestPrice === 0) {
      return 'NOTIFY ME';
    }

    return this.props.selectedSize !== null
      ? `SIZE ${this.props.selectedSize.size}`
      : 'SELECT A SIZE';
  }

  renderContent() {
    if (this.props.loading) {
      return <SimpleLoaderSmall />;
    }
    return (
      <View style={styles.contentContainer}>
        <Text
          style={styles.sizeText}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
          numberOfLines={1}
        >
          {this.buttonText()}
        </Text>
        {this.props.selectedSize === null && (
          <Image
            source={Images.downArrow}
            style={styles.downArrow}
            resizeMode="contain"
          />
        )}
      </View>
    );
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        style={styles.selectSizeButton}
        disabled={this.props.loading}
      >
        {this.renderContent()}
      </TouchableOpacity>
    );
  }
}

SizesButton.propTypes = {
  selectedSize: PropTypes.shape({
    size: PropTypes.string.isRequired,
  }),
  onPress: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  lowestPrice: PropTypes.number.isRequired,
};

SizesButton.defaultProps = {
  selectedSize: null,
};

export default SizesButton;
