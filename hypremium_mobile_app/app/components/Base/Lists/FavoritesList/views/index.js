import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import styles from './styles';
import AnimatedGridList from '../../AnimatedGridList';
import Scaled from '../../../../../themes/Scaled';
import NoFavorites from '../../../../../scenes/ProfileScreen/ProfileFavoritesScreen/NoFavorites';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

const CONTENT_INSET = Scaled.screen.width * 0.2;

class FavoritesListView extends PureComponent {
  render() {
    if (this.props.isLoading) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return (
      <Animated.View
        style={[styles.container, { marginTop: this.props.marginTop }]}
      >
        <AnimatedGridList
          centerContent
          isFavoritesPage
          removeClippedSubViews
          snapToAlignment="center"
          data={this.props.data}
          onScroll={this.props.onScroll()}
          contentInset={{ bottom: CONTENT_INSET }}
          renderItem={this.props.renderItem}
          isMounted={this.props.isMounted}
          dataLength={this.props.data.length}
          refreshing={this.props.isRefreshing}
          onRefresh={this.props.refresh}
          isGridView={this.props.isGridView}
          paginating={this.props.isPaginating}
          emptyContainer={<NoFavorites componentId={this.props.componentId} />}
        />
      </Animated.View>
    );
  }
}

FavoritesListView.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  isMounted: PropTypes.bool.isRequired,
  renderItem: PropTypes.func.isRequired,
  marginTop: PropTypes.shape({
    Value: PropTypes.number,
  }).isRequired,
  onScroll: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ).isRequired,
  isPaginating: PropTypes.bool.isRequired,
  isRefreshing: PropTypes.bool.isRequired,
  isGridView: PropTypes.bool.isRequired,
  refresh: PropTypes.func.isRequired,
};

export default FavoritesListView;
