import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import styles from './styles';
import RecentSearchesContainer from '../../Containers/RecentSearchesContainer';
import PopularSearchesContainer from '../../Containers/PopularSearchesContainer';

class SearchSuggestionsList extends PureComponent {
  render() {
    return (
      <View style={styles.suggestionsContainer}>
        <RecentSearchesContainer closeModal={this.props.closeModal} />
        <PopularSearchesContainer
          closeModal={this.props.closeModal}
          searchText={this.props.searchText}
        />
      </View>
    );
  }
}

SearchSuggestionsList.propTypes = {
  searchText: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default SearchSuggestionsList;
