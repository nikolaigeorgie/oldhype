import React, { PureComponent } from 'react';
import { FlatList, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import styles from './styles';

const BOTTOM_CONTENT_INSET = ifIphoneX(300) || 280;

class OpacityListView extends PureComponent {
  render() {
    const { opacity, orders, renderItem, zIndex } = this.props;
    return (
      <Animated.View style={[{ opacity, zIndex }, styles.container]}>
        <FlatList
          scrollEventThrottle={16}
          scrollsToTop={false}
          showsHorizontalScrollIndicator={false}
          style={[styles.flatlist]}
          onScroll={this.props.onScroll}
          contentInset={{ bottom: BOTTOM_CONTENT_INSET }}
          contentContainerStyle={styles.contentContainerStyle}
          renderItem={renderItem}
          onEndReached={this.props.onEndReached}
          data={orders}
          keyExtractor={item => `ProfileOrdersFeed.${item.id}`}
          ListEmptyComponent={this.props.ListEmptyComponent}
        />
      </Animated.View>
    );
  }
}

OpacityListView.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
  onScroll: PropTypes.func.isRequired,
  opacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  zIndex: PropTypes.number.isRequired,
  onEndReached: PropTypes.func.isRequired,
  ListEmptyComponent: PropTypes.element.isRequired,
};

export default OpacityListView;
