import React, { PureComponent } from 'react';
import { FlatList, Animated, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import styles from '../NewProductsList/Views/styles';
import { Images, Scaled } from '../../../../themes';
import NoContent from '../../Views/NoContent';

class GeneralFlatList extends PureComponent {
  render() {
    return (
      <Animated.View style={{ top: this.props.topOffset }}>
        <FlatList
          contentContainerStyle={[
            styles.flatListContainer,
            { marginTop: this.props.marginTop },
          ]}
          data={this.props.data}
          keyExtractor={this.props.keyExtractor}
          renderItem={this.props.renderItem}
          horizontal={this.props.horizontal}
          numColumns={this.props.horizontal ? undefined : 2}
          showsHorizontalScrollIndicator={false}
          contentInset={{ bottom: Scaled.screen.height * 0.03 }}
          onScroll={this.props.onScroll}
          onEndReached={this.props.onEndReached}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
          ListEmptyComponent={
            <NoContent
              noResultsText={this.props.noResultsText}
              image={Images.failedIcon}
              marginTop={this.props.noContentMarginTop}
              loading={this.props.loading}
            />
          }
        />
      </Animated.View>
    );
  }
}

GeneralFlatList.propTypes = {
  data: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  topOffset: PropTypes.shape({ value: PropTypes.number }),
  horizontal: PropTypes.bool,
  onScroll: PropTypes.func,
  marginTop: PropTypes.number,
  noResultsText: PropTypes.string,
  loading: PropTypes.bool,
  noContentMarginTop: PropTypes.number,
  onRefresh: PropTypes.func,
  refreshing: PropTypes.bool,
  onEndReached: PropTypes.func.isRequired,
};

GeneralFlatList.defaultProps = {
  horizontal: false,
  loading: false,
  noContentMarginTop: 0,
  onScroll: () => {},
  refreshing: false,
  onRefresh: () => {},
  topOffset: { value: 0 },
  marginTop: 0,
  noResultsText:
    'Sorry, no products available right now, please try refreshing',
};

export default GeneralFlatList;
