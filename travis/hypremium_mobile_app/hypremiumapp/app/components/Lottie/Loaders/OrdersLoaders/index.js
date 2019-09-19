import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import OrderLoader from './OrderLoader';
import styles from './styles';

class OrdersLoaders extends PureComponent {
  render() {
    return (
      <View style={[styles.container, { marginTop: this.props.marginTop }]}>
        <OrderLoader />
        <OrderLoader marginTop="4%" />
        <OrderLoader marginTop="8%" />
      </View>
    );
  }
}

OrdersLoaders.propTypes = {
  marginTop: PropTypes.number,
};

OrdersLoaders.defaultProps = {
  marginTop: 0,
};

export default OrdersLoaders;
