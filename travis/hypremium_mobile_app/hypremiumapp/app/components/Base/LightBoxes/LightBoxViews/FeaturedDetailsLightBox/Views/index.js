import React, { Component } from 'react';
import { Text, ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import * as Animatable from 'react-native-animatable';
import FeaturedListItem from '../../../../ListItems/FeaturedListItem';
import ProductViewHeader from '../../ProductDetailsLightBox/ProductDetails/TopToolBar/ProductViewHeader';
import PinAndShareButton from '../../../../../../navigation/PinAndShareButton';
import ImageCarousal from '../../../../Lists/ImageCarousal';
import FeaturedContent from './FeaturedContent';
import styles from './styles';

const renderLogo = () => <Text style={styles.hypremiumLabel}>Hypremium</Text>;

class FeaturedDetailsLightBoxView extends Component {
  render() {
    return (
      <View style={styles.absoluteBackgroundContainer}>
        <View
          style={[
            styles.container,
            {
              height: this.props.height,
              width: this.props.width,
              top: this.props.position.y,
              left: this.props.position.x,
              backgroundColor: `rgba(255, 255, 255, ${
                this.props.backgroundOpacity
              })`,
            },
          ]}
        >
          <ScrollView scrollEventThrottle={16}>
            <ProductViewHeader
              onPress={this.props.animateLightboxToClose}
              centerImage={renderLogo()}
              animatableOpacity={this.props.animatableOpacity}
              registerRef={this.props.registerFeaturedHeaderRef}
            >
              <PinAndShareButton
                productID={this.props.item.id}
                favoriteIsHidden
                productName={this.props.item.name}
              />
            </ProductViewHeader>
            <Animatable.View
              style={[
                {
                  opacity: this.props.animatableOpacity,
                },
                styles.imageCarousalContainer,
              ]}
              ref={this.props.registerImageCarousalRef}
            >
              <ImageCarousal data={[1, 2, 3, 4]} />
            </Animatable.View>
            <Animatable.View
              style={{
                flex: 1,
                alignSelf: 'center',
                opacity: this.props.animatableOpacity,
              }}
              ref={this.props.registerFeaturedDetailsRef}
            >
              <FeaturedContent />
            </Animatable.View>
          </ScrollView>
          <View
            style={[
              styles.imageContainer,
              {
                opacity: this.props.opacity,
              },
            ]}
          >
            <FeaturedListItem
              item={this.props.item}
              width={this.props.width}
              height={this.props.height}
            />
          </View>
        </View>
      </View>
    );
  }
}

FeaturedDetailsLightBoxView.propTypes = {
  item: PropTypes.shape({
    photo: PropTypes.number.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  }).isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  position: PropTypes.shape({
    y: PropTypes.number.isRequired,
    x: PropTypes.number.isRequired,
  }).isRequired,
  backgroundOpacity: PropTypes.number.isRequired,
  animatableOpacity: PropTypes.number.isRequired,
  opacity: PropTypes.number.isRequired,
  registerFeaturedHeaderRef: PropTypes.func.isRequired,
  registerFeaturedDetailsRef: PropTypes.func.isRequired,
  registerImageCarousalRef: PropTypes.func.isRequired,
  animateLightboxToClose: PropTypes.func.isRequired,
};

export default FeaturedDetailsLightBoxView;
