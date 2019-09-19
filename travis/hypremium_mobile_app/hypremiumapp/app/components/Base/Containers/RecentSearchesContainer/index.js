import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import RecentSearchesList from '../../Lists/RecentSearchesList/index';
import Fade from '../../Fade/index';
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
      isVisible: false,
    };
    this.removeDeletedQuery = this.removeDeletedQuery.bind(this);
  }

  async componentDidMount() {
    const recentSearches = await retrieveRecentSearches();
    const isVisible = recentSearches.length > 0;
    this.setState({ recentSearches, isVisible });
  }

  async removeDeletedQuery(id) {
    this.setState(state => ({
      isVisible: state.recentSearches.length - 1 > 0,
      recentSearches: state.recentSearches.filter(el => el.id !== id),
    }));
    await deleteSearchEntry(id);
  }

  render() {
    const { recentSearches, isVisible } = this.state;
    return (
      <Fade speed={300} visible={isVisible} style={styles.fadeStyle}>
        <View style={styles.container}>
          <Text style={styles.headerTitle}>Recent Searches</Text>
          <RecentSearchesList
            data={recentSearches}
            closeModal={this.props.closeModal}
            onDelete={this.removeDeletedQuery}
          />
        </View>
      </Fade>
    );
  }
}

RecentSearchesContainer.propTypes = {
  closeModal: PropTypes.func.isRequired,
};

export default RecentSearchesContainer;
