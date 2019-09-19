import React, { PureComponent } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images, Scaled } from '../../../../../themes';
import NoContent from '../../../Views/NoContent';

class OffersListView extends PureComponent {
  render() {
    return (
      <FlatList
        data={this.props.data}
        renderItem={this.props.renderItem}
        keyExtractor={this.props.keyExtractor}
        contentContainerStyle={styles.flatList}
        onEndReached={this.props.onEndReached}
        contentInset={this.props.contentInset}
        onScroll={this.props.onScroll}
        marginTop={this.props.marginTop}
        ListEmptyComponent={
          <NoContent
            noResultsText={this.props.noResultsText}
            image={Images.failedIcon}
            marginTop={Scaled.screen.width * 0.3}
            loading={this.props.isLoadingData}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={this.props.refreshing}
            onRefresh={this.props.onRefresh}
            tintColor="black"
          />
        }
      />
    );
  }
}

OffersListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      charge_amount: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
  noResultsText: PropTypes.string.isRequired,
  isLoadingData: PropTypes.bool.isRequired,
  onEndReached: PropTypes.func.isRequired,
  contentInset: PropTypes.objectOf(PropTypes.number).isRequired,
  onScroll: PropTypes.func.isRequired,
  marginTop: PropTypes.number.isRequired,
};

export default OffersListView;
