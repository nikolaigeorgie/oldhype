import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import BestDealsListItem from '../../ListItems/BestDealsListItem';
import BestDealsListView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { createBestDealsPaginator } from '../../../../redux/Analytics/Deals/actions';
import Scaled from '../../../../themes/Scaled';
import BlurredCardList from '../BlurredCardList';

const keyExtractor = item => `BestDealsList.${item.product_id}`;
const screenWrapper = {
  height: Scaled.screen.height,
  width: Scaled.screen.width,
};

class BestDealsList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      paginating: false,
      loading: false,
    };
    this.paginator = createBestDealsPaginator();
    this.onPressHeader = this.onPressHeader.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
  }

  async onPressHeader() {
    await Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ShowAllBestDeals,
        passProps: {
          headerText: 'Best Deals',
          dataCount: this.props.bestDeals.count,
          isBestDeals: true,
        },
        options: { bottomTabs: { visible: false } },
      },
    });
  }

  async onEndReached() {
    if (this.state.paginating || this.props.bestDeals.results.length < 19)
      return;
    await this.setState({ paginating: true });
    await this.props.dispatch(
      this.paginator.appendNextPage(this.props.bestDeals),
    );
    await this.setState({ paginating: false });
  }

  renderItem(item) {
    return (
      <BestDealsListItem
        item={item.item}
        componentId={this.props.componentId}
      />
    );
  }

  render() {
    if (!this.props.isShowAll) {
      return (
        <BestDealsListView
          isShowAll={this.props.isShowAll}
          data={this.props.bestDeals.results}
          onPressHeader={this.onPressHeader}
          renderItem={this.renderItem}
          keyExtractor={keyExtractor}
          marginTop={this.props.marginTop}
          isHorizontal={this.props.isHorizontal}
          onEndReached={this.onEndReached}
        />
      );
    }

    return (
      <View style={screenWrapper}>
        <BlurredCardList
          data={this.props.bestDeals.results}
          cardsIsOffset={false}
          marginTop={Scaled.screen.height * ifIphoneX(0.18, 0.25)}
          keyExtractor="NewProducts"
          paginating={this.state.paginating}
          refreshing={this.state.refreshing}
          loading={this.state.loading}
          onRefresh={this.onRefresh}
          onEndReached={this.onEndReached}
          noResultsText="Nothing is available, please try refreshing."
          componentId={this.props.componentId}
          contentInset={{ bottom: Scaled.screen.height * 0.12 }}
        />
      </View>
    );
  }
}

BestDealsList.propTypes = {
  bestDeals: PropTypes.shape({
    count: PropTypes.number,
    results: PropTypes.arrayOf(
      PropTypes.shape({
        current_price: PropTypes.number.isRequired,
        discount: PropTypes.number.isRequired,
        product: PropTypes.shape({
          name: PropTypes.string.isRequired,
          id: PropTypes.number.isRequired,
          photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired)
            .isRequired,
          subcategory: PropTypes.shape({
            name: PropTypes.string.isRequired,
          }).isRequired,
        }),
      }),
    ).isRequired,
  }).isRequired,
  componentId: PropTypes.string,
  isHorizontal: PropTypes.bool,
  isShowAll: PropTypes.bool,
  marginTop: PropTypes.number,
  dispatch: PropTypes.func.isRequired,
};

BestDealsList.defaultProps = {
  isHorizontal: true,
  isShowAll: false,
  componentId: '',
  marginTop: 0,
};

const mapStateToProps = state => ({
  bestDeals: state.analytics.deals.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BestDealsList);
