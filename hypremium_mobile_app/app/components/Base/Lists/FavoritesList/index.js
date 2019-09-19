import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { fetchUserFavorites } from '../../../../redux/Inventory/FavoriteProducts/actions';
import {
  transformFavoritesToArray,
  totalFavoritesCount,
} from '../../../../redux/Inventory/FavoriteProducts/selectors';
import FavoriteListLayout from './layout';

const isCloseToBottom = ({
  nativeEvent: { layoutMeasurement, contentOffset, contentSize },
}) => layoutMeasurement.height + contentOffset.y >= contentSize.height;

class FavoritesList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      refreshing: false,
      paginating: false,
      loading: false,
    };
    this.pullToRefresh = this.pullToRefresh.bind(this);
    this.paginate = this.paginate.bind(this);
    this.fetchMoreData = this.fetchMoreData.bind(this);
    this.togglePaginating = this.togglePaginating.bind(this);
    this.toggleRefresh = this.toggleRefresh.bind(this);
    this.toggleLoading = this.toggleLoading.bind(this);
  }

  async componentDidMount() {
    await this.fetchMoreData(this.props.data.length, this.toggleLoading);
  }

  async pullToRefresh() {
    const { refreshing } = this.state;
    const { data, count } = this.props;
    if (refreshing || data.count === count) return;
    await this.fetchMoreData(0, this.toggleRefresh);
  }

  async paginate(event) {
    const { data, count } = this.props;
    if (this.state.paginating || data.length >= count || count === -1) return;
    if (isCloseToBottom(event)) {
      await this.fetchMoreData(this.props.data.length, this.togglePaginating);
    }
  }

  async togglePaginating() {
    return this.setState(prevState => ({
      paginating: !prevState.paginating,
    }));
  }

  async toggleRefresh() {
    return this.setState(prevState => ({
      refreshing: !prevState.refreshing,
    }));
  }

  async toggleLoading() {
    return this.setState(prevState => ({
      loading: !prevState.loading,
    }));
  }

  async fetchMoreData(offset = 0, toggleLoader = () => {}) {
    if (this.state.refreshing || this.state.paginating) return;
    const { favoriteIds } = this.props;
    const favoritePath = favoriteIds.join('+');
    await toggleLoader();
    await this.props.dispatch(
      fetchUserFavorites({ offset, ids: favoritePath }),
    );
    await toggleLoader();
  }

  render() {
    return (
      <FavoriteListLayout
        isLoading={this.state.loading}
        componentId={this.props.componentId}
        isGridView={this.props.isGridView}
        data={this.props.data}
        paginate={this.paginate}
        refresh={this.pullToRefresh}
        isRefreshing={this.state.refreshing}
        isPaginating={this.state.paginating}
      />
    );
  }
}

FavoritesList.propTypes = {
  dispatch: PropTypes.func.isRequired,
  count: PropTypes.number.isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.number).isRequired,
  componentId: PropTypes.string.isRequired,
  isGridView: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

const mapStateToProps = state => ({
  favoriteIds: state.user.data.favoriteIds,
  data: transformFavoritesToArray(state),
  count: totalFavoritesCount(state),
});

export default connect(
  mapStateToProps,
  null,
)(FavoritesList);
