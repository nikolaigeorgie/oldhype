import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import styles from './styles';

export default class RulerItem extends PureComponent {
  render() {
    return (
      <View
        style={[
          {
            width: this.props.itemWidth,
            height: this.props.itemHeight,
            left: this.props.isSingleItem ? -10 : 0,
          },
          styles.container,
        ]}
      >
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.2}
          style={[styles.itemText]}
        >
          {this.props.item.size}
        </Text>
      </View>
    );
  }
}

RulerItem.propTypes = {
  itemHeight: PropTypes.number,
  itemWidth: PropTypes.number,
  item: PropTypes.shape({
    size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  }).isRequired,
  isSingleItem: PropTypes.bool,
};

RulerItem.defaultProps = {
  itemHeight: 50,
  itemWidth: 65,
  isSingleItem: false,
};
