import React, { Component } from 'react';
import { FlatList, View, Text, Image } from 'react-native';
import { Images } from '../../../../../../themes';
import styles from './styles';

const STATIC_TIER_DATA = [
  {
    tier: 1,
    points: 0,
    percent: '9.5%',
    image: Images.sellerTier1Badge,
  },
  {
    tier: 2,
    points: 10,
    percent: '9.0%',
    image: Images.sellerTier2Badge,
  },
  {
    tier: 3,
    points: 50,
    percent: '8.5%',
    image: Images.sellerTier3Badge,
  },
  {
    tier: 4,
    points: 200,
    percent: '8.0%',
    image: Images.sellerTier4Badge,
  },
  {
    tier: 5,
    points: 500,
    percent: '7.5%',
    image: Images.sellerTier5Badge,
  },
];

class SellerTierInfoModalBottom extends Component {
  renderItem(item) {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.leftView}>
          <View style={styles.blackCircle}>
            <Image
              style={styles.tierImage}
              source={item.item.image}
              resizeMode="contain"
            />
          </View>
        </View>
        <View style={styles.middleView}>
          <Text style={styles.tierLabel}>
            Tier {item.item.tier}{' '}
            <Text style={styles.percentText}>({item.item.percent})</Text>
          </Text>
          <Text style={styles.middleBlurb}>Gain {item.item.points} points</Text>
        </View>
        <View style={styles.rightView}>
          <Text style={styles.salesRemainingText}>
            {item.item.points / 2} Sales
          </Text>
        </View>
      </View>
    );
  }

  render() {
    return (
      <View style={styles.listContainer}>
        <FlatList
          data={STATIC_TIER_DATA}
          renderItem={this.renderItem}
          keyExtractor={item => `DraftsList.${item.tier}`}
        />
      </View>
    );
  }
}

export default SellerTierInfoModalBottom;
