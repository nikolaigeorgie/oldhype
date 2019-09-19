import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../../themes';
import AnimatedDeletableView from '../../../../Views/AnimatedDeletableView';
import componentStyles from './../../styles.base';

class RecentSearchesItemBrandAndCatView extends PureComponent {
  render() {
    const {
      brand,
      category,
      image,
      closeModal,
      deleteSearchQuery,
      itemVisibility,
    } = this.props;

    return (
      <AnimatedDeletableView
        styles={componentStyles.mainContainer}
        animatedValue={itemVisibility}
      >
        <TouchableOpacity
          onPress={closeModal}
          style={componentStyles.touchableContainer}
        >
          <View style={componentStyles.brandImageContainer}>
            <Image
              style={componentStyles.brandImage}
              source={{ uri: image }}
              resizeMode="contain"
            />
          </View>
          <View style={componentStyles.textContainer}>
            <Text style={componentStyles.brandText}>{brand}</Text>
            <Text
              style={componentStyles.footerText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {category}
            </Text>
          </View>
          <TouchableOpacity
            onPress={deleteSearchQuery}
            style={componentStyles.closeImageContainer}
          >
            <Image
              style={componentStyles.closeImage}
              source={Images.failedIcon}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </AnimatedDeletableView>
    );
  }
}

RecentSearchesItemBrandAndCatView.propTypes = {
  brand: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  deleteSearchQuery: PropTypes.func.isRequired,
  itemVisibility: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

export default RecentSearchesItemBrandAndCatView;
