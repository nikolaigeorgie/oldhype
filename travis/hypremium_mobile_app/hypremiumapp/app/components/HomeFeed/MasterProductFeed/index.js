import React, { Component } from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import styles from './styles';
import NoContent from '../../Base/Views/NoContent';
import { Images, Scaled } from '../../../themes';

const NO_CONTENT_TOP_MARGIN = Scaled.screen.width / 5;

class MasterProductFeed extends Component {
  render() {
    if (this.props.allProducts.length > 0) {
      return (
        <ScrollView
          style={styles.container}
          scrollEventThrottle={16}
          contentInset={{ bottom: ifIphoneX(210) || 150 }}
          onScroll={this.props.onScroll}
          refreshControl={
            <RefreshControl
              refreshing={this.props.loading}
              onRefresh={this.props.refreshData}
            />
          }
        >
          <NoContent
            noResultsText="Sorry, there is currently no content available"
            image={Images.buyNowIcon}
          />
        </ScrollView>
      );
    }

    return (
      <NoContent
        noResultsText={
          'There are no products to \n show at this time. Please check back soon!'
        }
        marginTop={NO_CONTENT_TOP_MARGIN}
        image={Images.buyNowIcon}
      />
    );
  }
}

MasterProductFeed.propTypes = {
  allProducts: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  loading: PropTypes.bool.isRequired,
  refreshData: PropTypes.func,
  onScroll: PropTypes.func.isRequired,
};

MasterProductFeed.defaultProps = {
  refreshData: () => null,
};

const mapStateToProps = state => ({
  allProducts: state.inventory.products.main.data,
});

export default connect(
  mapStateToProps,
  null,
)(MasterProductFeed);
