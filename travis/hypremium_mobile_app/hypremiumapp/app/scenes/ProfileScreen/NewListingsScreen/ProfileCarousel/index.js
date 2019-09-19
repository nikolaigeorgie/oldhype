import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Dimensions } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Actions as NavigationActions } from 'react-native-router-flux';
import ProfileCarouselItem from './ProfileCarouselItem';
import styles from './styles';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const itemWidth = ifIphoneX(screenWidth / 2) || screenWidth / 2.2;
const itemHeight = ifIphoneX(screenHeight / 4) || screenWidth / 2.1;

class ProfileCarousel extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: this.props.currentIndex,
    };
    this.onSnapToItem = this.onSnapToItem.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.itemSelected = this.itemSelected.bind(this);
    this.registerCarousalRef = this.registerCarousalRef.bind(this);
  }

  onSnapToItem(slideIndex) {
    this.setState({
      currentIndex: slideIndex,
    });
  }

  itemSelected(tappedIndex) {
    const selectOffsetItem = tappedIndex - this.state.currentIndex;
    if (selectOffsetItem === 2) {
      return this.carousel.snapToNext();
    } else if (selectOffsetItem === 0) {
      return this.carousel.snapToPrev();
    }

    if (tappedIndex === 1) {
      return NavigationActions.draftsScreen();
    } else if (tappedIndex === 2) {
      return NavigationActions.sellerAnalyticsScreen();
    }

    return NavigationActions.contactScreen();
  }

  registerCarousalRef(ref) {
    this.carousel = ref;
  }

  renderItem({ item, index }) {
    return (
      <ProfileCarouselItem
        title={item.title}
        index={index}
        itemHeight={itemHeight}
        itemWidth={itemWidth}
        currentIndex={this.state.currentIndex}
        itemSelected={this.itemSelected}
      />
    );
  }

  render() {
    return (
      <View style={styles.container}>
        <Carousel
          ref={this.registerCarousalRef}
          contentContainerCustomStyle={styles.contentContainerCustomStyle}
          data={this.props.data}
          renderItem={this.renderItem}
          sliderWidth={screenWidth}
          loop
          itemWidth={itemWidth}
          currentIndex={this.state.currentIndex}
          loopClonesPerSide={1}
          swipeThreshold={0}
          inactiveSlideScale={1}
          inactiveSlideOpacity={1}
          lockScrollWhileSnapping
          onSnapToItem={this.onSnapToItem}
          inactiveSlideShift={30}
          activeAnimationType="spring"
        />
      </View>
    );
  }
}

ProfileCarousel.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  currentIndex: PropTypes.number,
};

ProfileCarousel.defaultProps = {
  currentIndex: 0,
};

export default ProfileCarousel;
