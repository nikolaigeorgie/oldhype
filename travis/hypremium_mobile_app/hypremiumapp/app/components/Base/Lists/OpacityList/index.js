import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated } from 'react-native';
import OpacityListView from './OpacityListView';
import OrderItem from '../../ListItems/OfferOrderItem';

class OpacityList extends PureComponent {
  constructor(props) {
    super(props);
    const initialValue = props.isVisible ? 1 : 0;
    this.state = {
      zIndex: initialValue,
    };

    this.opacity = new Animated.Value(initialValue);
    this.renderItem = this.renderItem.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.isVisible !== this.props.isVisible) {
      const value = nextProps.isVisible ? 1 : 0;
      this.setState({ zIndex: value });
      Animated.timing(this.opacity, {
        toValue: value,
        duration: 250,
      }).start();
    }
    return null;
  }

  renderItem(item) {
    return <OrderItem item={item} isOffer={this.props.isOfferList} />;
  }

  render() {
    return (
      <OpacityListView
        orders={this.props.orders}
        renderItem={this.renderItem}
        onScroll={this.props.onScroll}
        opacity={this.opacity}
        zIndex={this.state.zIndex}
        onEndReached={this.props.onEndReached}
        ListEmptyComponent={this.props.ListEmptyComponent}
      />
    );
  }
}

OpacityList.propTypes = {
  orders: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  onScroll: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
  isOfferList: PropTypes.bool,
  onEndReached: PropTypes.func.isRequired,
  ListEmptyComponent: PropTypes.element.isRequired,
};

OpacityList.defaultProps = {
  isOfferList: false,
};

export default OpacityList;
