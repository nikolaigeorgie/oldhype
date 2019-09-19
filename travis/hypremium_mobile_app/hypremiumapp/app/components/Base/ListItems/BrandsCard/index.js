import React, { PureComponent } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';
import FastImage from '../../../FastImage';
import {
  GA_CATEGORIES,
  GA_ACTIONS,
  trackScreenEvent,
} from '../../../../lib/GoogleAnalytics';
import styles from './styles';

const trackBrandClicked = brand => {
  const { viewPressed: category } = GA_CATEGORIES;
  const { viewBrand: action } = GA_ACTIONS;
  const payload = {
    label: brand,
  };
  trackScreenEvent(category, action, payload);
};

class BrandsCard extends PureComponent {
  constructor(props) {
    super(props);
    this.handleBrandCardPress = this.handleBrandCardPress.bind(this);
  }

  handleBrandCardPress() {
    const { item } = this.props;
    NavigationActions.brand({
      item,
    });
    trackBrandClicked(item.name);
  }

  render() {
    return (
      <TouchableOpacity
        style={styles.cardContainer}
        onPress={this.handleBrandCardPress}
      >
        <View
          style={[
            styles.imageContainer,
            { shadowColor: this.props.item.color_hex },
          ]}
        >
          <FastImage
            style={[styles.brandImage]}
            source={{ uri: this.props.item.logo_circle }}
            renderIndicator={() => <SimpleLoaderSmall />}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.text}>{this.props.item.name}</Text>
      </TouchableOpacity>
    );
  }
}

BrandsCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    logo_circle: PropTypes.string.isRequired,
    color_hex: PropTypes.string.isRequired,
  }).isRequired,
};

export default BrandsCard;
