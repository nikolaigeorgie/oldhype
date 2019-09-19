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
          },
          styles.container,
        ]}
      >
        <View style={styles.separatorOuter} />
        <View style={styles.separatorInner} />
        <View style={styles.currentItemContainer}>
          <View style={styles.centerSeparator} />
          <Text
            style={styles.itemText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {this.props.item.size}
          </Text>
        </View>
        <View style={styles.separatorInner} />
        <View style={styles.separatorOuter} />
      </View>
    );
  }
}

RulerItem.propTypes = {
  itemHeight: PropTypes.number,
  itemWidth: PropTypes.number,
  item: PropTypes.shape({
    size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  }).isRequired,
  currentItem: PropTypes.string.isRequired,
};

RulerItem.defaultProps = {
  itemHeight: 50,
  itemWidth: 65,
};
