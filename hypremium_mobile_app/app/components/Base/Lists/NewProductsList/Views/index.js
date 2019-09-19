import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import styles from './styles';
import NoContent from '../../../Views/NoContent';
import Images from '../../../../../themes/Images';
import Scaled from '../../../../../themes/Scaled';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader';

class NewProductsListView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        {!this.props.isShowAll && (
          <HeaderWithRightComponent
            text="New Products"
            onPress={this.props.onPressHeader}
          />
        )}
        {this.props.loading ? (
          <View style={styles.loaderContainer}>
            <SpinningCircleLoader isDark />
          </View>
        ) : (
          <FlatList
            contentContainerStyle={[
              styles.flatListContainer,
              { marginTop: this.props.marginTop },
            ]}
            contentInset={{ bottom: this.props.marginTop }}
            data={this.props.data}
            keyExtractor={this.props.keyExtractor}
            renderItem={this.props.renderItem}
            horizontal={this.props.horizontal}
            numColumns={this.props.horizontal ? undefined : 2}
            showsHorizontalScrollIndicator={false}
            onEndReached={!this.props.horizontal && this.props.onEndReached}
            contentInsetAdjustmentBehavior="never"
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <NoContent
                noResultsText="No content available"
                image={Images.failedIcon}
                marginTop={Scaled.screen.width * 0.1}
                loading={this.props.loading}
              />
            }
          />
        )}
      </View>
    );
  }
}

NewProductsListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
  onPressHeader: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  horizontal: PropTypes.bool.isRequired,
  onEndReached: PropTypes.func.isRequired,
  isShowAll: PropTypes.bool.isRequired,
  marginTop: PropTypes.number.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default NewProductsListView;
