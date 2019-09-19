import React, { Component } from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../../themes';
import styles from './styles';

class PhotoViewHeader extends Component {
  render() {
    return (
      <Animatable.View
        style={[styles.header, { zIndex: 100, top: 100, opacity: 0 }]}
        duration={500}
        ref={ref => {
          this.topBarView = ref;
        }}
        useNativeDriver
      >
        <TouchableOpacity
          style={styles.closeButton}
          hitSlop={{
            top: 40,
            bottom: 40,
            left: 40,
            right: 40,
          }}
          onPress={NavigationActions.pop}
        >
          <Image source={Images.backArrowIcon} style={styles.closeImage} />
        </TouchableOpacity>
        <View style={styles.pinShare}>
          <Text style={styles.retakeText}>RETAKE</Text>
        </View>
      </Animatable.View>
    );
  }
}

export default PhotoViewHeader;
