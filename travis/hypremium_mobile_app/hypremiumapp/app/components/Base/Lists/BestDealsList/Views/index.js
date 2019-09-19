import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import Divider from '../../../Views/Divider';
import styles from './styles';

class BestDealsListView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Divider />
        <HeaderWithRightComponent
          text="Best Deals"
          onPress={this.props.onPressHeader}
        />
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={this.props.data}
          keyExtractor={this.props.keyExtractor}
          renderItem={this.props.renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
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
};

export default BestDealsListView;
