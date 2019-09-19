import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

class LaunchScreenNavBar extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    if (this.props.onPress) {
      this.props.onPress();
      return;
    }
    if (this.props.isEmailScreen) {
      Navigation.popToRoot(this.props.componentId);
    } else {
      Navigation.pop(this.props.componentId);
    }
  }

  render() {
    return (
      <View
        style={[
          styles.navbarContainer,
          {
            justifyContent: !this.props.showBackArrow
              ? 'flex-end'
              : 'space-between',
            top: this.props.top,
          },
        ]}
      >
        {this.props.showBackArrow && (
          <TouchableOpacity
            onPress={this.onPress}
            style={styles.buttonContainer}
            hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
          >
            <Image
              source={Images.backArrowIcon}
              style={[
                styles.backImageIcon,
                {
                  tintColor: this.props.isDark ? 'black' : 'white',
                },
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        <Text
          style={[this.props.isDark ? styles.navBarText : styles.whiteTitle]}
        >
          {this.props.text}
        </Text>
      </View>
    );
  }
}

LaunchScreenNavBar.propTypes = {
  isEmailScreen: PropTypes.bool,
  text: PropTypes.string.isRequired,
  onPress: PropTypes.oneOfType([PropTypes.func]),
  showBackArrow: PropTypes.bool,
  isDark: PropTypes.bool,
  top: PropTypes.number,
  componentId: PropTypes.string,
};

LaunchScreenNavBar.defaultProps = {
  isEmailScreen: false,
  onPress: null,
  showBackArrow: true,
  isDark: true,
  componentId: '',
  top: Scaled.navBarOffset,
};

export default LaunchScreenNavBar;
