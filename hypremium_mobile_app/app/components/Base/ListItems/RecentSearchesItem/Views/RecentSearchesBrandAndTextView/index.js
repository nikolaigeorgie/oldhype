import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../../themes';
import AnimatedDeletableView from '../../../../Views/AnimatedDeletableView';
import componentStyles from './../../styles.base';

const removeBrandAndWhitespace = (str, textToRemove) =>
  str.replace(textToRemove, '').replace(/\s\s+/g, ' ');

const onlyBrandText = (query, brand) =>
  query.trim().toLowerCase() === brand.trim().toLowerCase();

class RecentSearchesBrandAndTextView extends PureComponent {
  constructor(props) {
    super(props);

    const onlyBrand = onlyBrandText(props.query, props.brand);
    this.state = {
      onlyBrand,
    };
  }

  render() {
    const {
      brand,
      query,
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
            {!this.state.onlyBrand && (
              <Text
                style={componentStyles.footerText}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {removeBrandAndWhitespace(query, brand)}
              </Text>
            )}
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

RecentSearchesBrandAndTextView.propTypes = {
  brand: PropTypes.string.isRequired,
  query: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  deleteSearchQuery: PropTypes.func.isRequired,
  itemVisibility: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

export default RecentSearchesBrandAndTextView;
