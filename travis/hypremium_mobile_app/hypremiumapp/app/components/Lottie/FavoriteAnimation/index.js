import React, { PureComponent } from 'react';
import { Animated, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import Animation from 'lottie-react-native';
import favoriteHeart from '../../../assets/Lottie/LottieHeart.json';
import { updateUserFavorites } from '../../../redux/User/Data/actions';
import styles from './styles';
import {
  trackScreenEvent,
  GA_ACTIONS,
  GA_CATEGORIES,
} from '../../../lib/GoogleAnalytics';
import { removeFavorited } from '../../../redux/Inventory/Products/actions';

const DELAY_FOR_SHRINK_ANIMATION = 700;

class FavoriteAnimation extends PureComponent {
  constructor(props) {
    super(props);
    const { favoriteIds, productID } = this.props;
    const isFavorite = favoriteIds.includes(productID);
    const animationValue = isFavorite ? 0.9 : 0.3;

    this.state = {
      isFavorite,
      midAnimation: false,
      progress: new Animated.Value(animationValue),
    };
    this.animate = this.animate.bind(this);
  }

  static getDerivedStateFromProps(props, state) {
    const { favoriteIds, productID } = props;
    const isFavorite = favoriteIds.includes(productID);
    if (state.isFavorite !== isFavorite) {
      const animationValue = isFavorite ? 0.9 : 0.3;
      return {
        isFavorite,
        progress: new Animated.Value(animationValue),
        midAnimation: false,
      };
    }
    return null;
  }

  favorite() {
    const { favorite: action } = GA_ACTIONS;
    this.trackEvent(action);
  }

  unfavorite() {
    const { unfavorite: action } = GA_ACTIONS;
    this.trackEvent(action);
    const { productID, dispatch } = this.props;
    setTimeout(() => {
      dispatch(removeFavorited(productID));
    }, DELAY_FOR_SHRINK_ANIMATION);
  }

  trackEvent(action) {
    const { productName, productID } = this.props;
    const { buttonPressed: category } = GA_CATEGORIES;
    const payload = {
      label: productName,
      value: productID,
    };
    trackScreenEvent(category, action, payload);
  }

  async animate() {
    const { uuid, dispatch, productID, authenticated } = this.props;

    if (!authenticated) {
      NavigationActions.launchScreen();
      return;
    }
    this.props.animationHit();
    this.setState({ midAnimation: true });
    if (this.state.isFavorite) {
      Animated.timing(this.state.progress, {
        fromValue: 0.9,
        toValue: 1.0,
        duration: 1500,
      }).start(() => {
        this.state.progress.setValue(0.3);
        this.setState({ midAnimation: false });
        this.props.animationComplete();
        dispatch(updateUserFavorites(uuid, productID));
        this.unfavorite();
      });
    } else {
      Animated.timing(this.state.progress, {
        fromValue: 0.3,
        toValue: 0.9,
        duration: 1500,
      }).start(() => {
        this.state.progress.setValue(0.9);
        this.setState({ midAnimation: false });
        dispatch(updateUserFavorites(uuid, productID));
        this.favorite();
      });
    }
  }

  render() {
    return (
      <TouchableOpacity
        onPress={this.animate}
        underlayColor="transparent"
        disabled={this.state.midAnimation}
        style={styles.container}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        <Animation
          style={styles.animation}
          source={favoriteHeart}
          progress={this.state.progress}
        />
      </TouchableOpacity>
    );
  }
}

FavoriteAnimation.propTypes = {
  authenticated: PropTypes.bool.isRequired,
  uuid: PropTypes.string,
  productID: PropTypes.number.isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.number),
  animationComplete: PropTypes.func.isRequired,
  productName: PropTypes.string.isRequired,
  animationHit: PropTypes.func.isRequired,
  dispatch: PropTypes.func.isRequired,
};

FavoriteAnimation.defaultProps = {
  uuid: '',
  favoriteIds: [],
};

const mapStateToProps = state => ({
  authenticated: state.core.authenticated,
  uuid: state.user.data.uuid,
  favoriteIds: state.user.data.favoriteIds,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(FavoriteAnimation);
