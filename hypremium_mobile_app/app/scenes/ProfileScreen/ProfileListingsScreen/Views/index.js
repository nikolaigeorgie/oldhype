import React, { Component } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  I18nManager,
  LayoutAnimation,
} from 'react-native';
import PropTypes from 'prop-types';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import { Scaled, Fonts, Images, Colors } from '../../../../themes/index';
import styles from './styles';
import ListingsFlatList from '../../../../components/Base/Lists/ListingsFlatList';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

import FloatingRoundedButton from '../../../../components/Base/Buttons/FloatingRoundedButton';
import ModalPicker from '../../../../components/Base/Modals/ModalPicker';

class ProfileListingsScreenView extends Component {
  constructor(props) {
    super(props);

    this.state = {
      index: 0,
      routes: [
        {
          key: 'first',
          title: 'Active',
        },
        {
          key: 'second',
          title: 'Pending',
        },
        {
          key: 'third',
          title: 'Completed',
        },
      ],
    };

    this.onRenderIndicator = this.onRenderIndicator.bind(this);
    this.renderTabBar = this.renderTabBar.bind(this);
    this.firstRoute = this.firstRoute.bind(this);
    this.secondRoute = this.secondRoute.bind(this);
    this.thirdRoute = this.thirdRoute.bind(this);
    this.renderLabel = this.renderLabel.bind(this);
  }

  componentWillUpdate() {
    return LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    return LayoutAnimation.configureNext(null);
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
      <View style={styles.tabViewContainer}>
        <ListingsFlatList
          componentId={this.props.componentId}
          listingCategory="myListings"
          keyExtractor={item => `liveListings.${item.id}`}
        />
      </View>
    );
  }

  secondRoute() {
    return (
      <ListingsFlatList
        componentId={this.props.componentId}
        listingCategory="requiresAttentionListings"
        keyExtractor={item => `soldListings.${item.id}`}
      />
    );
  }

  thirdRoute() {
    return (
      <ListingsFlatList
        componentId={this.props.componentId}
        listingCategory="completedListings"
        keyExtractor={item => `completedListings.${item.id}`}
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
        <TabView
          navigationState={this.state}
          renderScene={SceneMap({
            first: this.firstRoute,
            second: this.secondRoute,
            third: this.thirdRoute,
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
        <FloatingRoundedButton
          title="Sort"
          onPress={this.props.handleSortButtonPress}
        />
        <ModalPicker
          showPicker={this.props.showSortPicker}
          submitButtonText="Done"
          selectedValue={this.props.selectedSortValue}
          onValueChange={this.props.onSortValueChange}
          onClose={this.props.sortingModalOnClose}
          onBackDropPress={this.props.sortingModalOnClose}
          fixtures={this.props.sortingFixtures}
        />
      </View>
    );
  }
}

ProfileListingsScreenView.propTypes = {
  componentId: PropTypes.string.isRequired,
  handleRightButtonPress: PropTypes.func.isRequired,
  handleSortButtonPress: PropTypes.func.isRequired,
  sortingFixtures: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
  sortingModalOnClose: PropTypes.func.isRequired,
  onSortValueChange: PropTypes.func.isRequired,
  selectedSortValue: PropTypes.string.isRequired,
  showSortPicker: PropTypes.bool.isRequired,
};

export default ProfileListingsScreenView;
