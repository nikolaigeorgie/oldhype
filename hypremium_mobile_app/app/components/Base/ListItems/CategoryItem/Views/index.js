import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';
import { ApplicationStyles } from '../../../../../themes/index';

class CategoryItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        style={[
          styles.mainContainer,
          this.props.isV2 && styles.mainContainerV2,
        ]}
        onPress={this.props.onPress}
      >
        <View
          style={[
            styles.imageShadowContainer &&
              !this.props.isV2 && { ...ApplicationStyles.bottomLightShadow },
          ]}
        >
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: this.props.photo }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        </View>
        {this.props.isV2 && (
          <View style={styles.categoryViewLabel}>
            <View style={styles.flexContainer}>
              <Text style={styles.categoryLabel}>{this.props.title}</Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  }
}

CategoryItemView.propTypes = {
  onPress: PropTypes.func.isRequired,
  photo: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  totalNewListings: PropTypes.number.isRequired,
  isV2: PropTypes.bool.isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
};

export default CategoryItemView;
