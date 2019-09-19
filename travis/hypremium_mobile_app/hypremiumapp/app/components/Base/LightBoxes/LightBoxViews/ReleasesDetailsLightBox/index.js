import React, { Component } from 'react';
import { LayoutAnimation, Text, View } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { Scaled } from '../../../../../themes';
import {
  fastSpringAnimation,
  springAnimation,
} from '../../../../../lib/utils/AnimationUtils';
import styles from './styles';
import ProductViewHeader from '../ProductDetailsLightBox/ProductDetails/TopToolBar/ProductViewHeader';
import PinAndShareButton from '../../../../../navigation/PinAndShareButton';
import ReleasesListItem from '../../../ListItems/ReleasesListItem';
import ReleaseDetails from '../../../Views/ReleaseDetails';
import ShareButton from '../../../../../components/Base/Buttons/ShareButton';
const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const ANIMATED_TRANSITION_ANIMATION = 300;
const RESET_VIEW_ANIMATION = 250;
const POP_AFTER_CLOSE_ANIMATION = 250;

const renderDateInHeader = date => (
  <Text style={styles.navBarTitle}>{moment(date).format('MM/DD/YYYY')}</Text>
);

class ReleasesDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      opacity: 0,
      width: this.props.width,
      height: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      backgroundColor: 'rgba(0, 0, 0, 0)',
      animatableOpacity: 0,
      opened: false,
    };
    this.animateLightboxToClose = this.animateLightboxToClose.bind(this);
    this.registerFeaturedRef = this.registerFeaturedRef.bind(this);
  }
  componentDidMount() {
    this.animateToFullView();
  }
  componentWillUpdate() {
    if (this.state.opened) {
      LayoutAnimation.configureNext(springAnimation);
    } else {
      LayoutAnimation.configureNext(fastSpringAnimation);
    }
  }

  animateToFullView() {
    setTimeout(() => {
      this.setState({
        opened: true,
        height: SCREEN_HEIGHT,
        width: SCREEN_WIDTH,
        position: { x: 0, y: -10 },
      });

      setTimeout(() => {
        if (!this.featuredHeader) return;
        this.featuredHeader.fadeInDown();
        this.featuredDetails.fadeInUp();

        this.setState({ opacity: 1, backgroundColor: 'rgba(0, 0, 0, 1)' });
      }, RESET_VIEW_ANIMATION);
    }, ANIMATED_TRANSITION_ANIMATION);
  }

  async animateLightboxToClose() {
    if (this.state.opened) {
      this.featuredHeader.fadeOutUp();
      this.featuredDetails.fadeOutDown();

      await this.setState({
        opened: false,
      });

      if (!this.featuredHeader) return;
      setTimeout(async () => {
        await this.setState({
          opacity: 0,
          backgroundColor: 'rgba(0, 0, 0, 0)',
        });
        this.setState({
          opened: false,
          height: this.props.height,
          width: this.props.width,
          position: { x: this.props.x, y: this.props.y },
        });

        setTimeout(NavigationActions.pop, POP_AFTER_CLOSE_ANIMATION);
      }, RESET_VIEW_ANIMATION);
    }
  }

  registerFeaturedRef(ref) {
    this.featuredDetails = ref;
  }

  render() {
    return (
      <View
        style={[
          styles.absoluteBackgroundContainer,
          { backgroundColor: `rgba(0, 0, 0, ${this.state.opacity})` },
        ]}
      >
        <View
          style={[
            styles.container,
            {
              height: this.state.height,
              width: this.state.width,
              top: this.state.position.y,
              left: this.state.position.x,
              backgroundColor: `rgba(0, 0, 0, ${this.state.opacity})`,
            },
          ]}
        >
          <ReleasesListItem
            item={this.props.item}
            width={this.state.width}
            backgroundColor={this.state.backgroundColor}
            height={this.state.height}
          >
            <LinearGradient
              colors={[
                'rgba(0, 0, 0, 0.2)',
                'rgba(0, 0, 0, 0.3)',
                'rgba(0, 0, 0, 1)',
              ]}
              style={[styles.linearGradient]}
            >
              <ProductViewHeader
                isDark={false}
                onPress={this.animateLightboxToClose}
                centerImage={renderDateInHeader(this.props.item.release_date)}
                animatableOpacity={this.state.animatableOpacity}
                registerRef={ref => {
                  this.featuredHeader = ref;
                }}
              >
                <ShareButton productName={this.props.item.title} />
              </ProductViewHeader>
              <View style={styles.separator} />
              <Animatable.View
                style={[
                  styles.footerDetails,
                  { opacity: this.state.animatableOpacity },
                ]}
                ref={this.registerFeaturedRef}
              >
                <ReleaseDetails item={this.props.item} />
              </Animatable.View>
            </LinearGradient>
          </ReleasesListItem>
        </View>
      </View>
    );
  }
}

ReleasesDetailsLightBox.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    release_date: PropTypes.string.isRequired,
  }).isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
};

export default ReleasesDetailsLightBox;
