import React, { Component } from 'react';
import {
  TouchableWithoutFeedback,
  ImageBackground,
  View,
  Animated,
} from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ReleasesListItemView extends Component {
  render() {
    return (
      <TouchableWithoutFeedback
        onPress={this.props.onPress}
        onPressIn={this.props.onPressIn}
        onPressOut={this.props.onPressOut}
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
              ref={`ReleaseList${this.props.item.id}`}
            >
              <ImageBackground
                source={{ uri: this.props.photo }}
                style={styles.image}
                resizeMode="cover"
              >
                {this.props.children}
              </ImageBackground>
            </Animated.View>
          </View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}

ReleasesListItemView.propTypes = {
  item: PropTypes.shape({
    images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
  photo: PropTypes.string.isRequired,
  transitionAnimation: PropTypes.shape({
    value: PropTypes.number,
  }),
  onPressIn: PropTypes.func.isRequired,
  onPressOut: PropTypes.func.isRequired,
  scale: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
};

ReleasesListItemView.defaultProps = {
  transitionAnimation: {},
};

export default ReleasesListItemView;
