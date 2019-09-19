import React, { PureComponent } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import PhotosItem from '../../ListItems/PhotosItem/index';

const keyExtractor = (item, index) => index;

class AddPhotosToListing extends PureComponent {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }

  renderItem(item, index, product) {
    return (
      <PhotosItem
        product={product}
        item={item}
        index={index}
        onPress={this.props.onPress}
      />
    );
  }

  render() {
    return (
      <FlatList
        data={this.props.userPhotos}
        renderItem={this.renderItem}
        extraData={this.props}
        contentContainerStyle={styles.contentContainerStyle}
        keyExtractor={keyExtractor}
        horizontal
        style={styles.flatlist}
        showsHorizontalScrollIndicator={false}
      />
    );
  }
}

AddPhotosToListing.propTypes = {
  userPhotos: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      base64: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default AddPhotosToListing;
