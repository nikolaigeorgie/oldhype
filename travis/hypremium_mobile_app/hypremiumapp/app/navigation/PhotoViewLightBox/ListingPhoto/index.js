import React, { Component } from 'react';
import { View, Image, Text } from 'react-native';
import styles from './styles';

const imageTypes = new Set(['Front', 'Back', 'Side', 'Packaging', 'Defect']);

class ListingPhoto extends Component {
  render() {
    const isBase64EncodedImage = !imageTypes.has(this.props.photo);
    if (!isBase64EncodedImage) {
      return (
        <View style={styles.placeholderTextContainer}>
          <Text style={styles.placeholderText}>{this.props.photo}</Text>
        </View>
      );
    }
    return (
      <View
        style={[
          {
            height: this.props.height,
            width: this.props.width,
            backgroundColor: 'black',
            top: this.props.top,
          },
        ]}
      >
        <Image
          resizeMode="contain"
          style={{
            alignSelf: 'center',
            backgroundColor: 'transparent',
            flex: 1,
            justifyContent: 'center',
            height: '95%',
            width: '95%',
            zIndex: 1,
          }}
          source={{ uri: this.props.photo }}
        />
      </View>
    );
  }
}

export default ListingPhoto;
