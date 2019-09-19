import React, { Component } from 'react';
import { TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';
import FastImage from '../../FastImage';
import styles from './styles';
import SpinningCircleLoader from '../../Lottie/SpinningCircleLoader';

class AvatarView extends Component {
  render() {
    if (this.props.loading) {
      return (
        <View style={{ height: this.props.height, width: this.props.width }}>
          <SpinningCircleLoader isDark={this.props.isDarkLoader} />
        </View>
      );
    }

    return (
      <TouchableOpacity
        style={[
          {
            marginTop: this.props.marginTop,
            marginRight: this.props.marginRight,
          },
          this.props.hasShadow && styles.shadow,
        ]}
        onPress={this.props.editAvatar}
      >
        <FastImage
          source={this.props.avatar}
          style={[
            styles.avatar,
            {
              height: this.props.height,
              width: this.props.width,
              borderRadius: this.props.height / 2,
            },
          ]}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

AvatarView.propTypes = {
  editAvatar: PropTypes.func.isRequired,
  avatar: PropTypes.number.isRequired,
  marginTop: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  hasShadow: PropTypes.bool.isRequired,
  marginRight: PropTypes.number.isRequired,
  loading: PropTypes.bool.isRequired,
  isDarkLoader: PropTypes.bool.isRequired,
};

export default AvatarView;
