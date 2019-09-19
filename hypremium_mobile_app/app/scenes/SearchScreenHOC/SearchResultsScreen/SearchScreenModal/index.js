import React, { Component } from 'react';
import PropTypes from 'prop-types';
import SearchSuggestionsList from '../../../../components/Base/Lists/SearchSuggestionsList';

class SearchScreenModal extends Component {
  render() {
    return (
      <SearchSuggestionsList
        closeModal={this.props.handleModalFieldPress}
        searchText={this.props.searchText}
        dropSearchBar={this.props.dropSearchBar}
      />
    );
  }
}

SearchScreenModal.propTypes = {
  dropSearchBar: PropTypes.func.isRequired,
  searchText: PropTypes.string.isRequired,
  handleModalFieldPress: PropTypes.func.isRequired,
};

export default SearchScreenModal;
