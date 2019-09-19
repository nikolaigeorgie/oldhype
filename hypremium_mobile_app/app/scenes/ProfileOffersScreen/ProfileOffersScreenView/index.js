import React, { Component } from 'react';
import { View, Text, Image, Animated, I18nManager } from 'react-native';
import PropTypes from 'prop-types';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import OffersList from '../../../components/Base/Lists/OffersList/index';
import OfferOrderList from '../../../components/Base/Lists/OfferOrderList/index';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar/index';
import { Scaled, Fonts, Images, Colors } from '../../../themes/index';
import styles from './styles';

const keyExtractor = item => `OffersList.${item.id}`;

class ProfileOffersScreenView extends Component {
  constructor(props) {
    super(props);

    this.state = {
      index: props.startOnSentTab ? 1 : 0,
      routes: [
        {
          key: 'first',
          title: 'Received',
        },
        {
          key: 'second',
          title: 'Sent',
        },
      ],
    };

    this.onRenderIndicator = this.onRenderIndicator.bind(this);
    this.renderTabBar = this.renderTabBar.bind(this);
    this.firstRoute = this.firstRoute.bind(this);
    this.secondRoute = this.secondRoute.bind(this);
    this.renderLabel = this.renderLabel.bind(this);
  }

  onRenderIndicator(params) {
    return props => {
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
  }

  firstRoute() {
    return (
      <OffersList
        noResultsText="No offers received"
        componentId={this.props.componentId}
      />
    );
  }

  secondRoute() {
    return (
      <OfferOrderList
        isOffer
        componentId={this.props.componentId}
        keyExtractor={keyExtractor}
        noContentTopMargin={Scaled.screen.height * 0.09}
      />
    );
  }

  renderLabel(props) {
    let index = 0;
    return ({ route }) => {
      const focused = index === props.navigationState.index;
      index += 1;
      return (
        <View>
          <Text
            style={[
              styles.tabBarLabelText,
              {
                color: focused ? Colors.black : Colors.HLighterGray,
                fontFamily: focused ? Fonts.type.black : Fonts.type.medium,
              },
            ]}
          >
            {route.title}
          </Text>
        </View>
      );
    };
  }

  renderTabBar(props) {
    return (
      <TabBar
        {...props}
        renderIndicator={this.onRenderIndicator(props)}
        renderLabel={this.renderLabel(props)}
        style={styles.tabBar}
        indicatorStyle={{ backgroundColor: 'black' }}
        labelStyle={{
          color:
            props.navigationState.index === this.state.index ? 'red' : 'blue',
          fontSize: Scaled.fontSize.h9,
          fontFamily: Fonts.type.black,
        }}
        getLabelText={({ route }) => route.title}
      />
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Offers"
          componentId={this.props.componentId}
        />
        <TabView
          navigationState={this.state}
          renderScene={SceneMap({
            first: this.firstRoute,
            second: this.secondRoute,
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

ProfileOffersScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default ProfileOffersScreenView;
