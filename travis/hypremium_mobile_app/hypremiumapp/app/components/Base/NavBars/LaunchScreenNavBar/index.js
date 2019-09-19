import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images, Scaled } from '../../../../themes';

class LaunchScreenNavBar extends PureComponent {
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
            onPress={this.props.onPress}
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
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func,
  showBackArrow: PropTypes.bool,
  isDark: PropTypes.bool,
  top: PropTypes.number,
};

LaunchScreenNavBar.defaultProps = {
  onPress: () => NavigationActions.pop(),
  showBackArrow: true,
  isDark: true,
  top: Scaled.navBarOffset,
};

export default LaunchScreenNavBar;
