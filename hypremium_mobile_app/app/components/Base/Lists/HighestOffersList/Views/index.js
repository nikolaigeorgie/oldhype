import React, { PureComponent } from 'react';
import { FlatList, View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { lastSevenDays } from '../../../../../lib/utils/DateFormatter';
import HeaderWithRightComponent from '../../../Views/HeaderWithRightComponent';
import Divider from '../../../Views/Divider';
import styles from './styles';

class HighestOffersListView extends PureComponent {
  render() {
    if (this.props.data.length === 0) {
      return null;
    }
    return (
      <View style={styles.container}>
        <Divider />
        <HeaderWithRightComponent
          text="Highest Offers"
          onPress={this.props.onPressHeader}
          customRightComponent={
            <View style={styles.lastWeekContainer}>
              <Text style={styles.lastWeek}>Last 7 Days</Text>
              <Text style={styles.date}>{lastSevenDays()}</Text>
            </View>
          }
        />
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

HighestOffersListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      highest_offer: PropTypes.number.isRequired,
    }),
  ).isRequired,
  isHorizontalList: PropTypes.bool.isRequired,
  onPressHeader: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
};

export default HighestOffersListView;
