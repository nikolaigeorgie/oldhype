import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Viewings from '../../../../../Viewings';
import TotalSold from '../../../../../TotalSold';
import styles from './styles';

class TrendingCardFooter extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <TotalSold totalSold={this.props.totalSold} />
        <Viewings
          weeklyView={this.props.weeklyView}
          style={styles.viewingsToday}
          height={15}
          width={15}
        />
      </View>
    );
  }
}

TrendingCardFooter.propTypes = {
  weeklyView: PropTypes.number.isRequired,
  totalSold: PropTypes.number.isRequired,
};

export default TrendingCardFooter;
