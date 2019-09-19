import React, { PureComponent } from 'react';
import { ScrollView, View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import Scaled from '../../../../../../themes/Scaled';
import BlurredCardList from '../../../../Lists/BlurredCardList';

const WHITE_GRADIENT = [
  'rgba(255,255,255, 0)',
  'rgba(255,255,255, 0.6)',
  'rgba(255,255,255, 1)',
  'rgba(255,255,255, 1)',
  'rgba(255,255,255, 1)',
];

class FeaturedContent extends PureComponent {
  render() {
    const { content, products } = this.props;

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.featuredContainer}
        scrollEnabled={false}
      >
        <LinearGradient colors={WHITE_GRADIENT} style={[styles.linearGradient]}>
          <View style={styles.featuredHeader}>
            <Text style={styles.productName}>
              {content.title.toUpperCase()}
            </Text>
            <View style={styles.brandImageContainer}>
              <Image style={styles.brandLogo} source={{ uri: content.logo }} />
            </View>
          </View>
          <View>
            <Text style={styles.category}>
              Now Available on{' '}
              <Text style={styles.hypremiumText}>Hypremium.</Text>
            </Text>
          </View>
        </LinearGradient>
        <BlurredCardList
          data={products}
          keyExtractor="FeaturedList"
          noResultsText="No results available"
          componentId={this.props.componentId}
          cardsIsOffset={false}
          scrollEnabled={false}
          marginTop={Scaled.screen.height * 0.03}
          backgroundColor="#fff"
        />
      </ScrollView>
    );
  }
}

FeaturedContent.propTypes = {
  content: PropTypes.shape({
    title: PropTypes.string,
    logo: PropTypes.string,
    description: PropTypes.string,
    subcategory: PropTypes.shape({
      name: PropTypes.string,
    }),
  }).isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};
export default FeaturedContent;
