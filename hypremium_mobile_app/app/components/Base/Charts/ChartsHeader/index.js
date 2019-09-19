import React, { Component } from 'react';
import { Image, Text, View } from 'react-native';
import moment from 'moment';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images } from '../../../../themes';
import Scaled from '../../../../themes/Scaled';
import GraphIntervalSelection from '../GraphIntervalSelection';

class ChartsHeader extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedInterval: 2,
    };

    this.data = {};

    this.handleIntervalOnPress = this.handleIntervalOnPress.bind(this);
  }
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

  handleIntervalOnPress(index) {
    this.setState({
      selectedInterval: index,
    });
    this.props.updateGraphFilterPoints(index);
  }

  render() {
    const { isAveragePrice, lastSoldPrice, currentDisplayedPrice } = this.props;

    return (
      <View style={styles.mainContainer}>
        <Text style={styles.avgPriceTitle}>Average Price Trend</Text>
        <View style={styles.chartStatsContainer}>
          <Text style={styles.lastPairSoldText}>
            Last <Text style={styles.innerLastSoldText}>sold</Text> {'\n'}
            price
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
        {/* TODO handle hide if insufficient data */}
        {/*<GraphIntervalSelection*/}
        {/*data={[*/}
        {/*{ key: '1H' },*/}
        {/*{ key: '1D' },*/}
        {/*{ key: '1W' },*/}
        {/*{ key: '1M' },*/}
        {/*{ key: '1Y' },*/}
        {/*]}*/}
        {/*isLightTint*/}
        {/*itemWidth={Scaled.screen.width * 0.15}*/}
        {/*itemUnselectedStyle={styles.itemUnselectedStyle}*/}
        {/*itemSelectedStyle={styles.itemSelectedStyle}*/}
        {/*onPress={this.handleIntervalOnPress}*/}
        {/*selectedInterval={this.state.selectedInterval}*/}
        {/*/>*/}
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
  updateGraphFilterPoints: PropTypes.func.isRequired,
};

export default ChartsHeader;
