import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import BlurredProductLightBox from '../../LightBoxes/LightBoxCards/BlurredProductLightBox/index';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class BlurredCard extends PureComponent {
  render() {
    const {
      marginLeft,
      marginRight,
      marginBottom,
      marginTop,
      isSearchScreen,
      item,
    } = this.props;
    const imageArray = isSearchScreen ? item.photos_iphone : item.photos_thumb;

    return (
      <BlurredProductLightBox
        product={item}
        photo={safeImage(imageArray)}
        componentId={this.props.componentId}
        isDisabled={false}
        isUniqueLightBox
        isSellerSearch={this.props.isSellerSearch}
        style={{
          marginTop,
          marginLeft,
          marginRight,
          marginBottom,
        }}
      />
    );
  }
}

BlurredCard.defaultProps = {
  isSellerSearch: false,
};

BlurredCard.propTypes = {
  marginLeft: PropTypes.number.isRequired,
  marginRight: PropTypes.number.isRequired,
  marginBottom: PropTypes.number.isRequired,
  marginTop: PropTypes.number.isRequired,
  isSellerSearch: PropTypes.bool,
  item: PropTypes.shape({
    sold_out: PropTypes.bool.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default BlurredCard;
