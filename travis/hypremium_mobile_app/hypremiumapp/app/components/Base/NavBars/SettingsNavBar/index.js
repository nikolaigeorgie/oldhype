import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';
import ClearHeader from '../../../ClearHeader';

class SettingsNavBar extends PureComponent {
  constructor(props) {
    super(props);

    this.handleOnPress = this.handleOnPress.bind(this);
  }

  handleOnPress() {
    this.props.customOnPress();
    NavigationActions.pop();
  }

  render() {
    const { noBackArrow } = this.props;

    return (
      <ClearHeader>
        <View
          style={[
            styles.mainContainer,
            noBackArrow
              ? { height: Scaled.screen.height / 11, paddingTop: 0 }
              : {},
          ]}
        >
          {!noBackArrow && (
            <View style={styles.backButtonContainer}>
              <TouchableOpacity
                onPress={this.handleOnPress}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 5 }}
                style={styles.backButton}
              >
                <Image
                  source={Images.backArrowIcon}
                  style={styles.backButtonImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{this.props.headerText}</Text>
          </View>
        </View>
      </ClearHeader>
    );
  }
}

SettingsNavBar.propTypes = {
  headerText: PropTypes.string.isRequired,
  customOnPress: PropTypes.func,
  noBackArrow: PropTypes.bool,
};

SettingsNavBar.defaultProps = {
  customOnPress: () => {},
  noBackArrow: false,
};

export default SettingsNavBar;
