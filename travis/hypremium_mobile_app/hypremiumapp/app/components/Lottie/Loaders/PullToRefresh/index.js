import React, { PureComponent } from 'react';
import { View, Image } from 'react-native';
import PropTypes from 'prop-types';

import { Images } from '../../../../themes';
import styles from './styles';

class PullToRefreshAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      refreshing: this.props.refreshing,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.refreshing !== prevState.refreshing) {
      return {
        refreshing: nextProps.refreshing,
      };
    }
    return null;
  }

  render() {
    const { topOffset } = this.props;
    return (
      <View style={[styles.container, { top: topOffset }]}>
        <View style={styles.animationContainer}>
          <Image style={styles.loader} source={Images.spinningLoader} />
        </View>
      </View>
    );
  }
}

PullToRefreshAnimation.propTypes = {
  refreshing: PropTypes.bool.isRequired,
};

PullToRefreshAnimation.propTypes = {
  topOffset: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

PullToRefreshAnimation.defaultProps = {
  topOffset: 50,
};

export default PullToRefreshAnimation;
