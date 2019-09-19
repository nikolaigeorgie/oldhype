import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';

class CategoryItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={this.props.onPress}
      >
        <View style={styles.imageShadowContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: this.props.photo }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.categoryText}>{this.props.title}</Text>
          <Text style={styles.totalNewListingsText}>{`${
            this.props.totalNewListings
          } Products`}</Text>
        </View>
      </TouchableOpacity>
    );
  }
}

CategoryItemView.propTypes = {
  onPress: PropTypes.func.isRequired,
  photo: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  totalNewListings: PropTypes.number.isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
};

export default CategoryItemView;
