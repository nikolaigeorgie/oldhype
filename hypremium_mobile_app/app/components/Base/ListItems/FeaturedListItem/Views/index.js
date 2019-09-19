import React, { PureComponent } from 'react';
import { View, Animated, Text, TouchableWithoutFeedback } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';

class FeaturedListItemView extends PureComponent {
  render() {
    return (
      <TouchableWithoutFeedback
        onPressIn={this.props.onPressIn}
        onPressOut={this.props.onPressOut}
        onPress={this.props.onPress}
      >
        <Animated.View style={this.props.transitionAnimation}>
          <View style={styles.shadowContainer}>
            <Animated.View
              style={[
                styles.mainContainer,
                {
                  width: this.props.width,
                  height: this.props.height,
                  transform: [{ scale: this.props.scale }],
                },
              ]}
              ref={`FeaturedList${this.props.item.id}`}
            >
              <Image
                source={{ uri: this.props.backgroundImage }}
                style={styles.image}
                resizeMode="cover"
              />
            </Animated.View>
            <View style={styles.backgroundImageTitleView}>
              {!this.props.isDisabled && (
                <Text style={styles.titleText}>
                  {this.props.item.background_image_title}
                </Text>
              )}
            </View>
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

FeaturedListItemView.propTypes = {
  onPress: PropTypes.func.isRequired,
  item: PropTypes.shape({
    background_image: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    background_image_title: PropTypes.string.isRequired,
  }).isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  transitionAnimation: PropTypes.shape({
    value: PropTypes.number,
  }),
  onPressIn: PropTypes.func.isRequired,
  onPressOut: PropTypes.func.isRequired,
  scale: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  isDisabled: PropTypes.bool,
};

FeaturedListItemView.defaultProps = {
  transitionAnimation: {},
  isDisabled: false,
};

export default FeaturedListItemView;
