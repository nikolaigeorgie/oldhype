import React, { PureComponent } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import styles from './styles';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';
import ClearBrandCard from '../../ListItems/ClearBrandCard';

class BrandsList extends PureComponent {
  constructor(props) {
    super(props);
    this.handleRenderItem = this.handleRenderItem.bind(this);
    this.renderHorizontalItem = this.renderHorizontalItem.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.toggleListItem = this.toggleListItem.bind(this);
  }
  toggleListItem(index) {
    if (!this.props.data[index].isSelected) triggerHapticFeedback();
    this.props.onChange(index);
  }

  toggleImage(index) {
    return this.props.data[index].isSelected ? 1.0 : 0.2;
  }

  renderItem(item, index) {
    // some lists have an itemIndex as they show only a portion of the full list
    // so we check for the item index if it exists, if not we know it's just one list
    // and can safely take the actual item index to toggle state.
    const itemIndex = item.index ? item.index : index;

    return (
      <TouchableOpacity
        style={[
          styles.brandListItem,
          this.props.isWhite
            ? styles.whiteCardListItem
            : styles.blackCardListItem,
          {
            backgroundColor: this.props.isWhite ? 'transparent' : '#000',
            marginBottom: this.props.marginBottom,
          },
        ]}
        onPress={() => this.toggleListItem(itemIndex)}
      >
        <Image
          style={[styles.image, { opacity: this.toggleImage(index) }]}
          source={{ uri: item.imageUrl }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }

  renderHorizontalItem(item, index) {
    const itemIndex = item.index ? item.index : index;
    return (
      <ClearBrandCard
        item={item}
        isWhite={this.props.isWhite}
        index={index}
        itemIndex={itemIndex}
        toggleImage={this.toggleImage(index)}
        toggleListItem={this.toggleListItem}
      />
    );
  }

  handleRenderItem({ item, index }) {
    if (this.props.horizontal) {
      return this.renderHorizontalItem(item, index);
    }
    return this.renderItem(item, index);
  }

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={this.props.data}
          keyExtractor={item => `BrandsList.${item.imageUrl}`}
          renderItem={this.handleRenderItem}
          numColumns={this.props.horizontal ? undefined : 3}
          horizontal={this.props.horizontal}
          extraData={this.props.data}
          showsHorizontalScrollIndicator={false}
          directionalLockEnabled
          style={{ flex: 1 }}
          contentInset={this.props.contentInset}
        />
      </View>
    );
  }
}

BrandsList.propTypes = {
  onChange: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      imageUrl: PropTypes.string.isRequired,
      isSelected: PropTypes.bool.isRequired,
    }).isRequired,
  ).isRequired,
  isWhite: PropTypes.bool,
  marginBottom: PropTypes.number,
  horizontal: PropTypes.bool,
  contentInset: PropTypes.shape({
    top: PropTypes.number,
    right: PropTypes.number,
    bottom: PropTypes.number,
    left: PropTypes.number,
  }),
};

BrandsList.defaultProps = {
  isWhite: false,
  marginBottom: 0,
  horizontal: false,
  contentInset: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
};

export default BrandsList;
