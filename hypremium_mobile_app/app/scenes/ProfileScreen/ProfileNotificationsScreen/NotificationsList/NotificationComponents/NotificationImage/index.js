import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import styles from './styles';
import FastImage from '../../../../../../components/FastImage';
import ProductLightBox from '../../../../../../components/Base/LightBoxes/LightBoxCards/ProductLightBox';
import Scaled from '../../../../../../themes/Scaled';
import { safeImage } from '../../../../../../lib/utils/ImageUtils';

const imageHeight = Scaled.screen.width * 0.09;
const imageWidth = Scaled.screen.width * 0.09;

class NotificationImage extends PureComponent {
  constructor(props) {
    super(props);
    this.lightBox = {
      getWrappedInstance: {
        showProductDetails: () => {},
      },
    };
    this.registerLightBoxRef = this.registerLightBoxRef.bind(this);
  }

  showLightBox() {
    this.lightBox.getWrappedInstance().showProductDetails();
  }

  registerLightBoxRef(ref) {
    this.lightBox = ref;
  }

  render() {
    const { image, isOrder, imageDimensions } = this.props;
    if (image === null) {
      return null;
    }
    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.imageContainer,
            isOrder ? styles.orderStyle : {},
            {
              height: imageDimensions,
              width: imageDimensions,
            },
          ]}
        >
          {this.props.isInStock ? (
            <ProductLightBox
              product={this.props.product}
              photo={safeImage(this.props.product.photos_thumb)}
              componentId={this.props.componentId}
              ref={this.registerLightBoxRef}
              imageHeight={imageHeight}
              imageWidth={imageWidth}
            />
          ) : (
            <FastImage
              source={image}
              style={[styles.image]}
              resizeMode="contain"
            />
          )}
        </Animated.View>
      </View>
    );
  }
}

NotificationImage.propTypes = {
  image: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({ uri: PropTypes.string }),
    PropTypes.number,
  ]),
  isOrder: PropTypes.bool,
  imageDimensions: PropTypes.number.isRequired,
  isInStock: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  product: PropTypes.shape({
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
    photos: PropTypes.arrayOf(PropTypes.string),
  }),
};

NotificationImage.defaultProps = {
  isOrder: false,
  isInStock: false,
  image: null,
  product: {
    photos_thumb: [],
    photos: [],
  },
};

export default NotificationImage;
