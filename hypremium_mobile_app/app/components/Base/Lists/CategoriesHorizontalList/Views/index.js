import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import Divider from '../../../Views/Divider';
import styles from './styles';

class CategoriesHorizontalListView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        {!this.props.isV2 && <Divider />}
        {!this.props.isV2 && (
          <HeaderWithRightComponent
            text="Categories"
            customRightComponent={<View />}
            onPress={this.props.onPressHeader}
          />
        )}
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={this.props.data}
          keyExtractor={this.props.keyExtractor}
          renderItem={this.props.renderItem}
          horizontal={this.props.isHorizontalList}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    );
  }
}

CategoriesHorizontalListView.propTypes = {
  isV2: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photo_thumb: PropTypes.string.isRequired,
      total_views: PropTypes.number.isRequired,
      daily_views: PropTypes.number.isRequired,
      weekly_views: PropTypes.number.isRequired,
      total_new_listings: PropTypes.number.isRequired,
    }),
  ).isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
  onPressHeader: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
};

export default CategoriesHorizontalListView;
