import React, { PureComponent } from 'react';
import { TouchableOpacity, Image, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

const imageTypes = new Set([
  'Front',
  'Back',
  'Side',
  'Packaging',
  'Defect',
  'Tags',
]);

class PhotosItem extends PureComponent {
  showPhoto() {
    this.props.onPress(this.props.product, this.props.index);
  }

  render() {
    const isBase64EncodedImage = !imageTypes.has(
      this.props.item.url || this.props.item.base64,
    );
    return (
      <TouchableOpacity
        onPress={() => this.showPhoto()}
        style={[
          styles.imageContainer,
          {
            overflow: isBase64EncodedImage ? 'hidden' : 'visible',
          },
        ]}
      >
        <View
          style={[
            styles.imageContainer,
            {
              overflow: isBase64EncodedImage ? 'hidden' : 'visible',
            },
          ]}
          ref={this.props.item}
        >
          {!isBase64EncodedImage && (
            <View style={styles.placeholderTextContainer}>
              <Text style={styles.placeholderText}>
                {this.props.item.title}
              </Text>
            </View>
          )}

          {isBase64EncodedImage && (
            <Image
              resizeMode="cover"
              style={styles.takenPhoto}
              source={{ uri: this.props.item.url }}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  }
}

PhotosItem.propTypes = {
  product: PropTypes.shape({}).isRequired,
  index: PropTypes.number.isRequired,
  item: PropTypes.shape({
    url: PropTypes.string,
    base64: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default PhotosItem;
