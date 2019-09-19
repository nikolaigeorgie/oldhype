import React, { PureComponent } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';

class FeaturedListItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={styles.shadowContainer}
        activeOpacity={0.9}
        onPress={this.props.onPress}
      >
        <View
          style={[
            styles.mainContainer,
            {
              width: this.props.width,
              height: this.props.height,
            },
          ]}
          ref={`FeaturedList${this.props.item.id}`}
        >
          <Image
            source={{ uri: this.props.item.background_image }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.backgroundImageTitleView}>
          <Text style={styles.titleText}>
            {this.props.item.background_image_title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
}

FeaturedListItemView.propTypes = {
  onPress: PropTypes.func.isRequired,
  item: PropTypes.shape({
    background_image: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};

export default FeaturedListItemView;
