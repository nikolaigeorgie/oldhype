import React, { Component } from 'react';
import { Animated, LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import FavoritesListView from '../views';
import Scaled from '../../../../../themes/Scaled';
import { springAnimation } from '../../../../../lib/utils/AnimationUtils';
import AnimatedFavoritedProduct from '../../../../../scenes/ProfileScreen/ProfileFavoritesScreen/AnimatedFavoritedProduct';

const INITIAL_TOP_MARGIN = Scaled.settingsNavBarHeight.height * 0.85;

class FavoriteListLayout extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isMounted: false,
    };
    this.mountListView = this.mountListView.bind(this);
    this.y = new Animated.Value(0);
    this.onScroll = this.onScroll.bind(this);
    this.renderItem = this.renderItem.bind(this);
  }

  componentDidMount() {
    this.mountListView();
  }

  componentWillUpdate() {
    if (this.state.isMounted) {
      LayoutAnimation.configureNext(springAnimation);
    }
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
  }

  onScroll() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          this.props.paginate(event);
        },
      },
    );
  }

  mountListView() {
    this.setState({ isMounted: true });
  }

  renderItem() {
    return this.props.data.map(item => (
      <AnimatedFavoritedProduct
        key={`AnimatingFavoriteCardIndex${item.id}`}
        product={item}
        componentId={this.props.componentId}
        isGridView={this.props.isGridView}
      />
    ));
  }

  render() {
    const marginTop = this.y.interpolate({
      inputRange: [0, INITIAL_TOP_MARGIN],
      outputRange: [INITIAL_TOP_MARGIN, 0],
      extrapolate: 'clamp',
    });

    return (
      <FavoritesListView
        marginTop={marginTop}
        isLoading={this.props.isLoading}
        componentId={this.props.componentId}
        isGridView={this.props.isGridView}
        data={this.props.data}
        refresh={this.props.refresh}
        isRefreshing={this.props.isRefreshing}
        isPaginating={this.props.isPaginating}
        onScroll={this.onScroll}
        renderItem={this.renderItem}
        isMounted={this.state.isMounted}
      />
    );
  }
}

FavoriteListLayout.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ),
  isPaginating: PropTypes.bool.isRequired,
  isRefreshing: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  isGridView: PropTypes.bool.isRequired,
  paginate: PropTypes.func.isRequired,
  refresh: PropTypes.func.isRequired,
};

FavoriteListLayout.defaultProps = {
  data: [],
};

export default FavoriteListLayout;
