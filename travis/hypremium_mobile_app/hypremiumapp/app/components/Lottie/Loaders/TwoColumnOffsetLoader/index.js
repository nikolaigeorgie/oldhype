import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import CardLoader from '../CardLoader';
import { Scaled } from '../../../../themes';
import styles from './styles';

class TwoColumnOffsetLoader extends PureComponent {
  render() {
    return (
      <View style={[styles.container, { marginTop: this.props.marginTop }]}>
        <View style={styles.rowContainer}>
          <CardLoader marginTop={Scaled.screen.width * 0.07} />
          <CardLoader />
        </View>
        <View style={styles.rowContainer}>
          <CardLoader marginTop={Scaled.screen.width * 0.052} />
          <CardLoader marginTop={-Scaled.screen.width * 0.02} />
        </View>
      </View>
    );
  }
}

TwoColumnOffsetLoader.propTypes = {
  marginTop: PropTypes.number,
};

TwoColumnOffsetLoader.defaultProps = {
  marginTop: 0,
};

export default TwoColumnOffsetLoader;
