import React, { PureComponent } from 'react';
import { Animated, View, Text, TouchableWithoutFeedback } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class AnimatedCarousalItem extends PureComponent {
  constructor(props) {
    super(props);
    this.handleOnPress = this.handleOnPress.bind(this);
  }

  handleOnPress() {
    const { title, index, handleOnPress } = this.props;
    handleOnPress(title, index);
  }

  render() {
    const { title, height, width, index, currentIndex } = this.props;
    return (
      <TouchableWithoutFeedback onPress={this.handleOnPress}>
        <Animated.View
          style={[{ height, width }, styles.carousalItemContainer]}
        >
          <View style={styles.carousalItem}>
            <Text
              style={[
                styles.carousalText,
                {
                  color: currentIndex === index ? '#000' : 'rgba(0, 0, 0, 0.1)',
                },
              ]}
            >
              {title}
            </Text>
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

AnimatedCarousalItem.propTypes = {
  index: PropTypes.number.isRequired,
  currentIndex: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  handleOnPress: PropTypes.func.isRequired,
};

export default AnimatedCarousalItem;
