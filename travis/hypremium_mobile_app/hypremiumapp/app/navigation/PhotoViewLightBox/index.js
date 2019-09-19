import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  LayoutAnimation,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { Actions as NavigationActions } from 'react-native-router-flux';
import AddPhotosToListing from '../../components/Base/Lists/AddPhotosToListing';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
import ListingPhoto from './ListingPhoto';
import PhotoViewHeader from './PhotoViewHeader';

const animationConfig = {
  duration: 500,
  create: {
    type: 'spring',
    springDamping: 0.85,
    property: 'opacity',
  },
  update: {
    type: 'spring',
    springDamping: 0.85,
    property: 'opacity',
  },
  delete: {
    type: 'spring',
    springDamping: 0.85,
    property: 'opacity',
  },
};

const styles = StyleSheet.create({
  absoluteBackgroundContainer: {
    flex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    top: 0,
  },
  wrapper: {},
});

class PhotoViewLightBox extends Component {
  constructor(props) {
    super(props);

    this.state = {
      opacity: 0,
      width: this.props.width,
      height: this.props.height,
      imageListHeight: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      opened: false,
      scrollEnabled: true,
      animatableOpacity: 0,
      imageTop: 0,
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({
        opened: true,
        height: screenHeight,
        imageListHeight: screenHeight / 1.7,
        width: screenWidth,
        position: { x: 0, y: 0 },
        opacity: 1,
        imageTop: '20%',
      });

      setTimeout(() => {
        this.photoViewHeader.topBarView.fadeInDown();
      }, 250);
    }, 300);
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(animationConfig);
  }

  renderPhotos() {
    return (
      <Swiper
        index={this.props.index}
        style={styles.wrapper}
        dotColor={'#dfdfdf'}
        activeDotColor="white"
      >
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[0]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[1]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[2]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[3]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[4]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[5]}
        />
        <ListingPhoto
          height={this.state.height}
          width={this.state.width}
          photo={this.props.product.userPhotos[6]}
        />
      </Swiper>
    );
  }

  render() {
    return (
      <View style={styles.absoluteBackgroundContainer}>
        <View
          useNativeDriver
          style={[
            styles.container,
            {
              opacity: this.state.opacity,
              height: this.state.height,
              width: this.state.width,
              top: this.state.position.y,
              left: this.state.position.x,
              backgroundColor: 'white',
            },
          ]}
        >
          <PhotoViewHeader
            ref={ref => {
              this.photoViewHeader = ref;
            }}
          />

          {/*<AddPhotosToListing*/}
          {/*photos={this.props.product.userPhotos}*/}
          {/*showProductDetailsModal={this.toggleProductDetails}*/}
          {/*product={this.props.item}*/}
          {/*width={this.state.width}*/}
          {/*height={this.state.height}*/}
          {/*/>*/}
          <Swiper
            index={this.props.index}
            style={styles.wrapper}
            dotColor={'#dfdfdf'}
            activeDotColor="white"
          >
            {this.renderPhotos()}
          </Swiper>
        </View>
      </View>
    );
  }
}

export default PhotoViewLightBox;
