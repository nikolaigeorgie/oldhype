import React, { PureComponent } from 'react';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import ScrollToSeeAnimation from '../../../../assets/Lottie/scroll-to-see-animation.json';
import styles from './styles';

class ScrollToSeeView extends PureComponent {
  componentDidMount() {
    this.animation.play();
  }

  render() {
    return (
      <View style={[styles.container]}>
        <Animation
          ref={animation => {
            this.animation = animation;
          }}
          source={ScrollToSeeAnimation}
          style={{}}
          loop
        />
      </View>
    );
  }
}

export default ScrollToSeeView;
