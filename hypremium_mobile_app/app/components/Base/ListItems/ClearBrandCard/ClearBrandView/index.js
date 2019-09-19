import React, { PureComponent } from 'react';
import { TouchableOpacity, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SimpleLoaderSmall from '../../../../Lottie/SimpleLoaderSmall';

class ClearBrandCardView extends PureComponent {
  render() {
    const { item, index } = this.props;
    const itemIndex = item.index ? item.index : index;
    return (
      <TouchableOpacity
        style={[styles.brandListItem]}
        onPress={() => this.props.toggleListItem(itemIndex)}
      >
        <Image
          style={[styles.image, { opacity: this.props.toggleImage }]}
          source={{ uri: item.imageUrl }}
          renderIndicator={() => <SimpleLoaderSmall />}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

ClearBrandCardView.propTypes = {
  item: PropTypes.shape({
    imageUrl: PropTypes.string,
    index: PropTypes.number,
  }).isRequired,
  index: PropTypes.number.isRequired,
  toggleListItem: PropTypes.func.isRequired,
  toggleImage: PropTypes.number.isRequired,
};

export default ClearBrandCardView;
