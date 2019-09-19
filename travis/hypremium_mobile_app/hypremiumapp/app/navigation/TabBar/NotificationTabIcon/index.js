import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableWithoutFeedback, View, Animated } from 'react-native';
import { connect } from 'react-redux';
import {
  animateHomeScroll,
  animateSearchScroll,
} from '../../../redux/Styles/actions';
import styles from './styles';
import { Scaled } from '../../../themes';

class NotificationTabIcon extends PureComponent {
  constructor(props) {
    super(props);
    this.scaleX = new Animated.Value(1);
    this.scaleY = new Animated.Value(1);
    this.animateTabIcon = this.animateTabIcon.bind(this);
  }

  animateTabIcon() {
    const { currentIndex } = this.props;
    if (currentIndex === 0) {
      this.props.dispatch(animateHomeScroll(true));
    } else if (currentIndex === 1) {
      this.props.dispatch(animateSearchScroll(true));
    }
    Animated.sequence([
      Animated.parallel([
        Animated.timing(this.scaleX, {
          toValue: 0.9,
          duration: 100,
        }),
        Animated.timing(this.scaleY, {
          toValue: 0.9,
          duration: 100,
        }),
      ]),
      Animated.parallel([
        Animated.timing(this.scaleX, {
          toValue: 1,
          duration: 100,
        }),
        Animated.timing(this.scaleY, {
          toValue: 1,
          duration: 100,
        }),
      ]),
    ]).start();
    this.props.onPress();
  }

  renderRedDot() {
    const { unviewed } = this.props;
    if (unviewed > 0) {
      return <View style={styles.notification} />;
    }
    return <View />;
  }

  renderImage() {
    const {
      index,
      currentIndex,
      unselectedTabImage,
      selectedTabImage,
    } = this.props;
    return index === currentIndex ? selectedTabImage : unselectedTabImage;
  }
  render() {
    return (
      <TouchableWithoutFeedback onPress={this.animateTabIcon}>
        <View style={styles.container}>
          {this.renderRedDot()}
          <Animated.Image
            style={[
              {
                height: Scaled.screen.width * 0.11,
                width: Scaled.screen.width * 0.11,
              },
              {
                transform: [{ scaleX: this.scaleX }, { scaleY: this.scaleY }],
              },
            ]}
            source={this.renderImage()}
          />

          {/* replace the animated image above with the lottie file from the design team */}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

NotificationTabIcon.propTypes = {
  onPress: PropTypes.func.isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  unviewed: PropTypes.number.isRequired,
  selectedTabImage: PropTypes.number.isRequired,
  unselectedTabImage: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  unviewed: state.user.data.notifications.unviewed,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NotificationTabIcon);
