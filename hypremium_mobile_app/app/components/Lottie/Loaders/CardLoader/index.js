import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import Animation from 'lottie-react-native';
import lottieLoader from '../../../../assets/Lottie/CardLoader.json';
import styles from './styles';

class CardLoader extends PureComponent {
  constructor(props) {
    super(props);
    this.registerRef = this.registerRef.bind(this);
  }
  componentDidMount() {
    this.animation.play();
  }

  registerRef(animation) {
    this.animation = animation;
  }

  render() {
    return (
      <View style={[styles.container, { marginTop: this.props.marginTop }]}>
        <Animation
          ref={this.registerRef}
          style={styles.animation}
          source={lottieLoader}
          loop
        />
      </View>
    );
  }
}

CardLoader.propTypes = {
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

CardLoader.defaultProps = {
  marginTop: 0,
};

export default CardLoader;
