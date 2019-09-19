import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

export default class ProfileCarouselItem extends Component {
  renderBlur() {
    const selectedIndex = this.props.index - this.props.currentIndex;
    const OFFSET = 20;

    return selectedIndex === 1 ? (
      <View />
    ) : (
      <View
        style={[
          styles.blurredView,
          {
            width: this.props.itemWidth,
            height: this.props.itemHeight + OFFSET,
          },
        ]}
      />
    );
  }

  render() {
    const { title, index, currentIndex } = this.props;
    const selectedIndex = index - currentIndex;

    return (
      <TouchableOpacity onPress={() => this.props.itemSelected(index, title)}>
        <View
          style={[
            {
              width: this.props.itemWidth,
              height: this.props.itemHeight,
            },
            styles.container,
          ]}
        >
          <View style={styles.currentItemContainer}>
            <Text
              style={[
                styles.itemText,
                { color: selectedIndex === 1 ? '#000' : 'rgba(0, 0, 0, 0.1)' },
              ]}
            >
              {title}
            </Text>
          </View>
        </View>
        {this.renderBlur()}
      </TouchableOpacity>
    );
  }
}

ProfileCarouselItem.propTypes = {
  itemHeight: PropTypes.number,
  itemWidth: PropTypes.number,
  itemSelected: PropTypes.func.isRequired,
  currentIndex: PropTypes.number,
  index: PropTypes.number,
  title: PropTypes.string.isRequired,
};

ProfileCarouselItem.defaultProps = {
  itemHeight: 50,
  itemWidth: 65,
  currentIndex: 0,
  index: 0,
};
