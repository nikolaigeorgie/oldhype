import React, { Component } from 'react';
import { SafeAreaView, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';

class ViewAllButton extends Component {
  render() {
    return (
      <View style={styles.containerView}>
        {/* TODO add the correct transition for view all */}
        <TouchableOpacity onPress={() => {}}>
          <LinearGradient
            style={styles.blurredListItem}
            colors={['rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 1)']}
          >
            <Text style={styles.text}>View all</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }
}

export default ViewAllButton;
