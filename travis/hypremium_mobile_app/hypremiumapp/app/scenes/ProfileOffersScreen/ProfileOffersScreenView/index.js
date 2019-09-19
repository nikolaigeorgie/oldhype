import React, { Component } from 'react';
import { View, Image, Animated, I18nManager, ScrollView } from 'react-native';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import OffersList from '../../../components/Base/Lists/OffersList/index';
import OfferOrderList from '../../../components/Base/Lists/OfferOrderList/index';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar/index';
import { Scaled, Fonts, Images } from '../../../themes/index';
import styles from './styles';

const firstRoute = () => <OffersList noResultsText="No offers received" />;
const secondRoute = () => <OfferOrderList isOffer />;

class ProfileOffersScreenView extends Component {
  constructor(props) {
    super(props);

    this.state = {
      index: 0,
      routes: [
        {
          key: 'first',
          title: 'received',
        },
        {
          key: 'second',
          title: 'sent',
        },
      ],
    };

    this.onRenderIndicator = this.onRenderIndicator.bind(this);
    this.renderTabBar = this.renderTabBar.bind(this);
  }

  onRenderIndicator = params => props => {
    const { width, position, navigationState } = props;
    const translateX = Animated.multiply(
      Animated.multiply(
        position.interpolate({
          inputRange: [0, navigationState.routes.length - 1],
          outputRange: [0, navigationState.routes.length - 1],
          extrapolate: 'clamp',
        }),
        width,
      ),
      I18nManager.isRTL ? -1 : 1,
    );

    return (
      <Animated.View
        style={[
          styles.indicator,
          { width, transform: [{ translateX }] },
          this.props.indicatorStyle,
        ]}
      >
        <Image
          source={Images.halfCircle}
          style={{ height: 12, width: 12 }}
          resizeMode="contain"
        />
      </Animated.View>
    );
  };

  renderTabBar(props) {
    return (
      <TabBar
        {...props}
        renderIndicator={this.onRenderIndicator(props)}
        style={styles.tabBar}
        indicatorStyle={{ backgroundColor: 'black' }}
        labelStyle={{
          color: '#000',
          fontSize: Scaled.fontSize.h9,
          fontFamily: Fonts.type.black,
        }}
      />
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar headerText="Offers" />
        <TabView
          navigationState={this.state}
          renderScene={SceneMap({
            first: firstRoute,
            second: secondRoute,
          })}
          renderTabBar={this.renderTabBar}
          onIndexChange={index => this.setState({ index })}
          initialLayout={{
            width: Scaled.screen.width,
            height: Scaled.screen.height,
          }}
          useNativeDriver
          style={{
            top: Scaled.settingsNavBarHeight.height,
          }}
        />
      </View>
    );
  }
}

export default ProfileOffersScreenView;
