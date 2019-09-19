import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import Divider from '../../../Views/Divider';
import styles from './styles';

class TrendingListView extends PureComponent {
  render() {
    return (
      <View>
        <Divider />
        <HeaderWithRightComponent
          text="Trending"
          showAll={this.props.showAll}
          onPress={this.props.onPressHeader}
        />
        <View
          style={{
            height: this.props.renderHeight,
            overflow: 'hidden',
          }}
        >
          <FlatList
            data={this.props.trending}
            renderItem={this.props.renderItem}
            keyExtractor={this.props.keyExtractor}
            style={styles.flatList}
            scrollEnabled={false}
          />
        </View>
      </View>
    );
  }
}

TrendingListView.propTypes = {
  showAll: PropTypes.bool.isRequired,
  trending: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  onPressHeader: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  renderHeight: PropTypes.number.isRequired,
};

export default TrendingListView;
