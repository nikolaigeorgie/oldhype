import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import Divider from '../../../Views/Divider';
import styles from './styles';

class BestDealsListView extends PureComponent {
  render() {
    if (this.props.data.length === 0) {
      return null;
    }
    return (
      <View style={styles.container}>
        {!this.props.isShowAll && (
          <View>
            <Divider />
            <HeaderWithRightComponent
              text="Deals"
              onPress={this.props.onPressHeader}
            />
          </View>
        )}
        <FlatList
          contentContainerStyle={[
            styles.flatListContainer,
            { marginTop: this.props.marginTop },
          ]}
          contentInset={{ bottom: this.props.marginTop }}
          data={this.props.data}
          keyExtractor={this.props.keyExtractor}
          renderItem={this.props.renderItem}
          horizontal={this.props.isHorizontal}
          numColumns={this.props.isHorizontal ? 1 : 2}
          showsHorizontalScrollIndicator={false}
          onEndReached={!this.props.isHorizontal && this.props.onEndReached}
          contentInsetAdjustmentBehavior="never"
          showsVerticalScrollIndicator={false}
        />
      </View>
    );
  }
}

BestDealsListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      current_price: PropTypes.number.isRequired,
      discount: PropTypes.number.isRequired,
      product: PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
        subcategory: PropTypes.shape({
          name: PropTypes.string.isRequired,
        }).isRequired,
      }),
    }),
  ).isRequired,
  onPressHeader: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  isHorizontal: PropTypes.bool.isRequired,
  marginTop: PropTypes.number.isRequired,
  isShowAll: PropTypes.bool.isRequired,
  onEndReached: PropTypes.func.isRequired,
};

export default BestDealsListView;
