import React, { PureComponent } from 'react';
import { View, Image, Text } from 'react-native';
import styles from './styles';
import { Images } from '../../../../themes';

class NoFavorites extends PureComponent {
  render() {
    return (
      <View style={styles.noFavoritesContainer}>
        <View style={[styles.centerNoContent]}>
          <View style={styles.noContentIcons}>
            <Image
              resizeMode="contain"
              style={styles.heartIcon}
              source={Images.heartIconHighResolution}
            />
          </View>
          <Text style={styles.noContentHeader}>Add to Your Favorites</Text>
          <Text style={styles.noContentText}>
            Here you can see items that you have added to watch for prices,
            availability, and alerts. Search and add an item directly from here.
          </Text>
        </View>
      </View>
    );
  }
}

export default NoFavorites;
