import React, { Component } from 'react';
import {
  Text,
  View,
  Animated,
  LayoutAnimation,
  InteractionManager,
} from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles';
import { Scaled } from '../../themes';
import AnimatedGridList from '../../components/Base/Lists/AnimatedGridList';
import { indexFilteredProducts } from '../../redux/Inventory/Products/actions';
import SearchScreenHOC from '../SearchScreenHOC';
import AnimatedTrendingCard from '../../components/Base/ListItems/AnimatedTrendingCard';
import ListingSearchLoader from '../../components/Lottie/Loaders/ListingSearchLoader';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import { refreshUser } from '../../lib/UserApi';
import { storePopularProducts } from '../../redux/Inventory/PopularProducts/actions';
import { springAnimation } from '../../lib/utils/AnimationUtils';

class NewSellItemScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isGridView: false,
      trendingLoading: false,
    };
    this.scrollY = new Animated.Value(0);
    this.renderTrendingItem = this.renderTrendingItem.bind(this);
    this.fetchTrendingProducts = this.fetchTrendingProducts.bind(this);
    this.popBack = this.popBack.bind(this);
  }

  async componentDidMount() {
    await LayoutAnimation.configureNext(springAnimation);
    if (this.props.trendingItems.length > 0) return;
    InteractionManager.runAfterInteractions(() => {
      this.fetchTrendingProducts();
      refreshUser(this.props.dispatch);
    });
  }

  componentWillUpdate() {
    return LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    return LayoutAnimation.configureNext(null);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  async fetchTrendingProducts() {
    await this.setState({ trendingLoading: true });
    const orders = await this.props.dispatch(
      indexFilteredProducts({ sort_string: 'new_orders', sort_order: 'desc' }),
    );
    this.props.dispatch(storePopularProducts(orders));
    this.setState({ trendingLoading: false });
  }

  renderTrendingItem(data, animatedValue) {
    const { isGridView } = this.state;
    return data.filter(item => item.last_sold_at).map((item, index) => (
      <AnimatedTrendingCard
        product={item}
        navProps={this.props}
        index={index}
        isGridView={isGridView}
        key={`AnimatedTrendingCardIndex${item.id}`}
        animatedValue={animatedValue}
        onPress={() => {
          LayoutAnimation.configureNext(null);
          Navigation.push(this.props.componentId, {
            component: {
              name: Routes.SellItemSizes,
              passProps: {
                product: item,
                accessedFromProfile: this.props.accessedFromProfile,
                newListing: { isNew: true },
              },
              options: {
                bottomTabs: { visible: false },
              },
            },
          });
        }}
      />
    ));
  }

  render() {
    const { trendingItems } = this.props;
    return (
      <View style={styles.containerView}>
        <View style={styles.searchResultsContainer}>
          <View style={styles.startSearchText}>
            <AnimatedGridList
              isListingsSearchPage
              data={trendingItems}
              dataLength={trendingItems.length}
              loading={this.state.trendingLoading}
              componentId={this.props.componentId}
              centerContent={false}
              isMounted
              loader={
                <ListingSearchLoader bottom={Scaled.screen.height * -0.05} />
              }
              renderItem={this.renderTrendingItem}
              decelerationRate={0}
            />
          </View>
        </View>
      </View>
    );
  }
}

NewSellItemScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  trendingItems: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  accessedFromProfile: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
};

NewSellItemScreen.defaultProps = {
  accessedFromProfile: false,
};

const mapStateToProps = state => ({
  trendingItems: state.inventory.popularProducts,
  brands: state.inventory.brands.data.results,
  categories: state.inventory.categories.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const wrappedListingFunnel = SearchScreenHOC(NewSellItemScreen);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(wrappedListingFunnel);
