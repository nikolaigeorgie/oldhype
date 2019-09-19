import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import ListingsCard from '../../ListItems/ListingsCard/index';
import WideCardLoader from '../../../Lottie/WideCardLoader/index';
import { Scaled } from '../../../../themes/';
import styles from './styles';

const WALLET_INITIAL_HEIGHT = Scaled.screen.height * 0.35;
const NUMBER_OF_LISTS = 4;

class ListingsFlatList extends PureComponent {
  constructor(props) {
    super(props);
    this.onScroll = this.onScroll.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.state = {
      data: props.data,
    };
    this.toggledCardsDown = true;
    this.startValue = 0;
    this.isDown = false;
  }

  static getDerivedStateFromProps(props, state) {
    if (props.data.length !== state.data.length) {
      return {
        data: props.data,
      };
    }
    return null;
  }

  async onScroll(e) {
    const offset = e.nativeEvent.contentOffset.y;
    const movedDown = offset > this.startValue;
    const { index } = this.props;
    if (movedDown && this.toggledCardsDown) {
      this.startValue = offset;
      if (this.props.walletCardIsAnimating) return;
      this.props.toggleWalletCardList(index, !movedDown);
      this.toggledCardsDown = false;
      return;
    }
    if (!movedDown && !this.toggledCardsDown) {
      this.startValue = offset;
      if (this.props.walletCardIsAnimating) return;
      this.props.toggleWalletCardList(index, !movedDown);
      this.toggledCardsDown = true;
    }
    this.startValue = offset;
  }

  returnContentInset() {
    const { index } = this.props;
    const offsetUnit = WALLET_INITIAL_HEIGHT / NUMBER_OF_LISTS;
    return WALLET_INITIAL_HEIGHT - (offsetUnit * index) / 2;
  }

  renderItem(item) {
    return <ListingsCard data={item.item} unmount={this.props.unmount} />;
  }

  render() {
    if (this.props.loading) {
      return (
        <View style={styles.lazyLoadersContainer}>
          <WideCardLoader />
          <WideCardLoader />
          <WideCardLoader />
        </View>
      );
    }
    return (
      <FlatList
        bounces={false}
        contentContainerStyle={styles.flatListContainer}
        data={this.state.data}
        keyExtractor={this.props.keyExtractor}
        renderItem={this.renderItem}
        onEndReached={this.props.onEndReached}
        contentInset={{ bottom: this.returnContentInset() }}
        removeClippedSubviews
        onScroll={this.onScroll}
        scrollEventThrottle={15}
      />
    );
  }
}

ListingsFlatList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      action_deadline: PropTypes.string,
      asking_price: PropTypes.number,
      defects: PropTypes.arrayOf(PropTypes.string),
      id: PropTypes.number,
      order_id: PropTypes.number,
      packaging: PropTypes.string,
      product: PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      }).isRequired,
      product_id: PropTypes.number,
      seller_profile_id: PropTypes.number,
      size: PropTypes.string,
      state: PropTypes.string,
      tags: PropTypes.bool,
    }),
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  onEndReached: PropTypes.func.isRequired,
  unmount: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  index: PropTypes.number.isRequired,
  toggleWalletCardList: PropTypes.func.isRequired,
  walletCardIsAnimating: PropTypes.bool.isRequired,
};

export default ListingsFlatList;
