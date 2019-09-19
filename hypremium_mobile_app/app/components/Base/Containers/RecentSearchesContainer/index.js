import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import RecentSearchesList from '../../Lists/RecentSearchesList/index';
import {
  retrieveRecentSearches,
  deleteSearchEntry,
} from '../../../../lib/utils/SearchingUtils';
import styles from './styles';

class RecentSearchesContainer extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      recentSearches: [],
    };
    this.removeDeletedQuery = this.removeDeletedQuery.bind(this);
  }

  async componentDidMount() {
    const recentSearches = await retrieveRecentSearches();
    await this.setState({ recentSearches });
  }

  async removeDeletedQuery(id) {
    this.setState(state => ({
      isVisible: state.recentSearches.length - 1 > 0,
      recentSearches: state.recentSearches.filter(el => el.id !== id),
    }));
    await deleteSearchEntry(id);
  }

  render() {
    const { recentSearches } = this.state;
    if (recentSearches.length === 0) {
      return null;
    }
    return (
      <View style={[styles.container, styles.fadeStyle]}>
        <Text style={styles.headerTitle}>Recent Searches</Text>
        <RecentSearchesList
          data={recentSearches}
          closeModal={this.props.closeModal}
          onDelete={this.removeDeletedQuery}
        />
      </View>
    );
  }
}

RecentSearchesContainer.propTypes = {
  closeModal: PropTypes.func.isRequired,
};

export default RecentSearchesContainer;
