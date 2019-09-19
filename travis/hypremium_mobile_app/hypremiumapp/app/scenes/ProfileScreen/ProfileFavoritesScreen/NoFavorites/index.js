import React, { PureComponent } from 'react';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { View, Image, Text } from 'react-native';
import styles from './styles';
import { Images } from '../../../../themes';
import SettingsModalButton from '../../../../components/Base/Buttons/SettingsModalButton';

class NoFavorites extends PureComponent {
  constructor(props) {
    super(props);
    this.navigateBackToHome = this.navigateBackToHome.bind(this);
  }

  navigateBackToHome() {
    NavigationActions.jump('storeScreen');
    NavigationActions.replace('tabbar');
  }

  render() {
    return (
      <View style={styles.noFavoritesContainer}>
        <View style={[styles.centerNoContent]}>
          <View style={styles.noContentIcons}>
            <Image
              resizeMode="contain"
              style={styles.heartIcon}
              source={Images.heartIcon}
            />
          </View>
          <Text style={styles.noContentHeader}>Add to Your Favorites</Text>
          <Text style={styles.noContentText}>
            Here you can see items that you have added to watch for prices,
            availability, and alerts. Search and add an item directly from here.
          </Text>
          <SettingsModalButton
            style={styles.addItemsButton}
            textStyle={styles.addItemsButtonText}
            buttonText="Add Items"
            onPress={this.navigateBackToHome}
          />
        </View>
      </View>
    );
  }
}

export default NoFavorites;
