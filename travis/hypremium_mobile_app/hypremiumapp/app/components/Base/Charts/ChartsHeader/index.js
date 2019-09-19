import React, { Component } from 'react';
import { Image, Text, View } from 'react-native';
import moment from 'moment';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images } from '../../../../themes';
import Scaled from '../../../../themes/Scaled';

class ChartsHeader extends Component {
  renderDateText() {
    const { graphType, currentDisplayedDate } = this.props;

    switch (graphType) {
      case 0:
        return moment(currentDisplayedDate).format('h:mm a');
      case 1:
        return moment(currentDisplayedDate).format('dddd');
      case 2:
        return moment(currentDisplayedDate).format('MMMM DD');
      default:
        return moment(currentDisplayedDate).format('MM/DD/YY');
    }
  }

  render() {
    const { isAveragePrice, lastSoldPrice, currentDisplayedPrice } = this.props;

    return (
      <View style={styles.mainContainer}>
        <Text style={styles.avgPriceTitle}>Average Price Trend</Text>
        <View style={styles.chartStatsContainer}>
          <Text style={styles.lastPairSoldText}>
            Last <Text style={styles.innerLastSoldText}>new</Text> {'\n'} pair
            sold
          </Text>
          <View style={styles.lastPrice}>
            <Text style={styles.lastSoldPriceText}>${lastSoldPrice}</Text>
            <Image style={styles.greenUpArrow} source={Images.GreenArrowIcon} />
            <View style={{ marginLeft: Scaled.screen.width * 0.26 }}>
              {isAveragePrice ? (
                <Text style={styles.avgNewText}>
                  <Text style={styles.priceText}>${currentDisplayedPrice}</Text>
                  {'\n'}
                  Avg new
                </Text>
              ) : (
                <Text style={styles.avgNewText}>
                  <Text style={styles.priceText}>{`$${Math.round(
                    currentDisplayedPrice,
                  )}`}</Text>
                  {'\n'}
                  {this.renderDateText()}
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}

ChartsHeader.propTypes = {
  lastSoldPrice: PropTypes.number.isRequired,
  isAveragePrice: PropTypes.bool.isRequired,
  currentDisplayedDate: PropTypes.instanceOf(Date).isRequired,
  currentDisplayedPrice: PropTypes.number.isRequired,
  graphType: PropTypes.number.isRequired,
};

export default ChartsHeader;
