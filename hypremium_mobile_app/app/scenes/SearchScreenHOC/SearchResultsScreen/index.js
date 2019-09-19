/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Keyboard, LayoutAnimation } from 'react-native';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import SearchScreenModal from '../SearchResultsScreen/SearchScreenModal';
import SearchResultsList from '../SearchResultsScreen/SearchResultsList';

class SearchResultsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showModal: true,
    };
  }

  componentDidMount() {
    this.keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      this.keyboardDidShow.bind(this),
    );
    this.keyboardDidHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide.bind(this),
    );
  }

  componentWillUpdate() {
    return LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    this.keyboardDidShowListener.remove();
    this.keyboardDidHideListener.remove();
    return LayoutAnimation.configureNext(null);
  }

  async keyboardDidShow() {
    await this.setState({
      showModal: true,
    });
  }

  async keyboardWillHide() {
    await this.setState({
      showModal: false,
    });
  }

  render() {
    if (!this.state.showModal) {
      return (
        <SearchResultsList
          count={this.props.count}
          refreshing={this.props.refreshing}
          onRefresh={this.props.onRefresh}
          componentId={this.props.componentId}
          data={this.props.data}
          loading={this.props.loading}
          paginating={this.props.paginating}
          searchText={this.props.searchText}
          triggerPagination={this.props.triggerPagination}
          isSearchScreen={this.props.isSearchScreen}
        />
      );
    }
    return (
      <SearchScreenModal
        dropSearchBar={this.props.dropSearchBar}
        searchText={this.props.searchText}
        handleModalFieldPress={this.props.handleModalFieldPress}
      />
    );
  }
}

SearchResultsScreen.propTypes = {
  dropSearchBar: PropTypes.func.isRequired,
  isSearchScreen: PropTypes.bool.isRequired,
  handleModalFieldPress: PropTypes.func.isRequired,
  data: PropTypes.array.isRequired,
  paginating: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
  refreshing: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  searchText: PropTypes.string.isRequired,
  triggerPagination: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  count: PropTypes.number.isRequired,
};
export default SearchResultsScreen;
