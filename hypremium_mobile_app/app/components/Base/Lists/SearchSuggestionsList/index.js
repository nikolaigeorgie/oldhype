import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import styles from './styles';
import RecentSearchesContainer from '../../Containers/RecentSearchesContainer';
import PopularSearchesContainer from '../../Containers/PopularSearchesContainer';
import RightEdgeView from '../../RightEdgeView';

class SearchSuggestionsList extends PureComponent {
  render() {
    return (
      <View style={styles.suggestionsContainer}>
        <RecentSearchesContainer
          searchText={this.props.searchText}
          closeModal={this.props.closeModal}
        />
        <PopularSearchesContainer
          closeModal={this.props.closeModal}
          searchText={this.props.searchText}
        />
        <RightEdgeView onRightEdgePressed={this.props.dropSearchBar} />
      </View>
    );
  }
}

SearchSuggestionsList.defaultProps = {
  dropSearchBar: () => {},
};

SearchSuggestionsList.propTypes = {
  dropSearchBar: PropTypes.func,
  searchText: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default SearchSuggestionsList;
