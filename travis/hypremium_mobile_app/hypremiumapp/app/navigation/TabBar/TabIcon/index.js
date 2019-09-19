import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { TouchableWithoutFeedback, View, Animated } from 'react-native';
import { connect } from 'react-redux';

import {
  animateHomeScroll,
  animateSearchScroll,
} from '../../../redux/Styles/actions';
import { Scaled } from '../../../themes';
import styles from './styles';

class TabIcon extends PureComponent {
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
        <View style={[this.props.styles || styles.container]}>
          <Animated.Image
            style={[
              {
                height: Scaled.screen.width * 0.11,
                width: Scaled.screen.width * 0.11,
                transform: [{ scaleX: this.scaleX }, { scaleY: this.scaleY }],
              },
            ]}
            source={this.renderImage()}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

const mapDispatchToProps = dispatch => ({
  dispatch,
});

TabIcon.propTypes = {
  selectedTabImage: PropTypes.number.isRequired,
  unselectedTabImage: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  styles: PropTypes.objectOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.shape({
        shadowOffset: PropTypes.string,
      }),
    ]),
  ),
};

TabIcon.defaultProps = {
  styles: {},
};

export default connect(
  null,
  mapDispatchToProps,
)(TabIcon);
