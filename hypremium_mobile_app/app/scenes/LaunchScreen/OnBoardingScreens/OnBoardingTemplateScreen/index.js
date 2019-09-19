import React, { PureComponent } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import NewLaunchScreenNavBar from '../../../../components/Base/NavBars/LaunchScreenNavBar';
import styles from './styles';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';

class OnBoardingTemplateScreen extends PureComponent {
  componentDidMount() {
    trackScreenView('onBoardingTemplateScreen');
  }

  render() {
    return (
      <View style={styles.container}>
        <View style={{ marginTop: 10 }}>
          <NewLaunchScreenNavBar
            text={this.props.navBarText}
            showBackArrow={this.props.showBackArrow}
          />
        </View>
        <View
          style={[
            styles.headerContainer,
            this.props.isLogo && styles.logoContainer,
          ]}
        >
          <Text style={[styles.subHeader, this.props.isLogo && styles.logo]}>
            {this.props.subHeader}
          </Text>
        </View>
        <View style={styles.mainView}>{this.props.children}</View>
        <View style={styles.footer}>
          {!this.props.isLogo && (
            <WhiteButton
              text="NEXT"
              onPress={this.props.onPressNext}
              disabled={this.props.disabled}
              isLoading={this.props.isLoading}
            />
          )}
          {this.props.skipVisible && (
            <View
              style={{
                width: '100%',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
              }}
            >
              <TouchableOpacity
                hitSlop={{ top: 25, bottom: 25, left: 25, right: 25 }}
                onPress={this.props.onPressSkip}
                style={styles.skipTouchable}
              >
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            </View>
          )}
          {!this.props.skipVisible && <View style={styles.containerPadding} />}
        </View>
      </View>
    );
  }
}

OnBoardingTemplateScreen.propTypes = {
  subHeader: PropTypes.string.isRequired,
  navBarText: PropTypes.string.isRequired,
  onPressNext: PropTypes.func.isRequired,
  onPressSkip: PropTypes.func,
  skipVisible: PropTypes.bool,
  disabled: PropTypes.bool,
  showBackArrow: PropTypes.bool,
  isLoading: PropTypes.bool,
  isLogo: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

OnBoardingTemplateScreen.defaultProps = {
  onPressSkip: null,
  isLogo: false,
  skipVisible: false,
  disabled: false,
  showBackArrow: true,
  isLoading: false,
};

export default OnBoardingTemplateScreen;
