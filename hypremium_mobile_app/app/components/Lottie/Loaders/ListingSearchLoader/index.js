import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../../assets/Lottie/CardLoader.json';
import styles from './styles';
import { Scaled } from '../../../../themes';

class ListingSearchLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.registerAnimationRef = this.registerAnimationRef.bind(this);
  }
  componentDidMount() {
    this.animation.play();
  }

  registerAnimationRef(ref) {
    this.animation = ref;
  }

  render() {
    return (
      <View style={[styles.container, { bottom: this.props.bottom }]}>
        <Animation
          ref={this.registerAnimationRef}
          source={lottieLoader}
          loop
          style={{}}
        />
      </View>
    );
  }
}

ListingSearchLoader.propTypes = {
  bottom: PropTypes.number,
};

ListingSearchLoader.defaultProps = {
  bottom: Scaled.screen.width * 0.11,
};

export default ListingSearchLoader;
