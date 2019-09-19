import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Image, TouchableOpacity } from 'react-native';
import Images from '../../../../../themes/Images';
import styles from './styles';

class PriceGraphModalButtonView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        hitSlop={{
          top: 15,
          right: 15,
          bottom: 15,
          left: 15,
        }}
        onPress={this.props.handleGraphButton}
      >
        <View style={styles.priceGraphView}>
          <Image style={styles.graphIcon} source={Images.priceGraphIcon} />
        </View>
      </TouchableOpacity>
    );
  }
}

PriceGraphModalButtonView.propTypes = {
  handleGraphButton: PropTypes.func.isRequired,
};

export default PriceGraphModalButtonView;
