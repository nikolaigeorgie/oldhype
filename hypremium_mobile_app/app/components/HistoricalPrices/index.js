import React, { Component } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getGraphData } from '../../redux/Analytics/GraphData/actions';
import GraphIntervalSelection from '../Base/Charts/GraphIntervalSelection';
import SpinningCircleLoader from '../Lottie/SpinningCircleLoader';
import ChartsHeader from '../Base/Charts/ChartsHeader';
import InsufficientDataPriceGraph from '../Base/Charts/InsufficientDataPriceGraph';
import PriceGraph from '../Base/Charts/PriceGraph';
import styles from './styles';
import Fixtures from '../../lib/utils/Fixtures';
import { roundToFixed } from '../../lib/utils/NumberFormatter';

const MIN_NUMBER_OF_POINTS = 3;

const data = {
  year: [
    { start_stamp: new Date(2016, 1, 3), price: 762.09, index: 0 },
    { start_stamp: new Date(2016, 1, 10), price: 758.34, index: 1 },
    { start_stamp: new Date(2016, 1, 17), price: 718.14, index: 2 },
    { start_stamp: new Date(2016, 1, 24), price: 812.41, index: 3 },
    { start_stamp: new Date(2016, 1, 31), price: 792.08, index: 4 },
    { start_stamp: new Date(2016, 2, 7), price: 704.08, index: 5 },
    { start_stamp: new Date(2016, 2, 14), price: 703.13, index: 6 },
    { start_stamp: new Date(2016, 2, 21), price: 657.26, index: 7 },
    { start_stamp: new Date(2016, 2, 28), price: 664.93, index: 8 },
    { start_stamp: new Date(2016, 3, 6), price: 695.58, index: 9 },
    { start_stamp: new Date(2016, 3, 13), price: 636.78, index: 10 },
    { start_stamp: new Date(2016, 3, 20), price: 754.35, index: 11 },
    { start_stamp: new Date(2016, 3, 27), price: 738.97, index: 12 },
    { start_stamp: new Date(2016, 4, 3), price: 673.68, index: 13 },
    { start_stamp: new Date(2016, 4, 10), price: 767.47, index: 14 },
    { start_stamp: new Date(2016, 4, 17), price: 711.04, index: 15 },
    { start_stamp: new Date(2016, 4, 24), price: 789.16, index: 16 },
    { start_stamp: new Date(2016, 5, 1), price: 806.06, index: 17 },
    { start_stamp: new Date(2016, 5, 8), price: 756.59, index: 18 },
    { start_stamp: new Date(2016, 5, 15), price: 736.7, index: 19 },
    { start_stamp: new Date(2016, 5, 22), price: 591.22, index: 20 },
    { start_stamp: new Date(2016, 5, 29), price: 560.67, index: 21 },
    { start_stamp: new Date(2016, 6, 5), price: 516.49, index: 22 },
    { start_stamp: new Date(2016, 6, 12), price: 576.12, index: 23 },
    { start_stamp: new Date(2016, 6, 19), price: 623.63, index: 24 },
    { start_stamp: new Date(2016, 6, 26), price: 642.6, index: 25 },
    { start_stamp: new Date(2016, 7, 3), price: 685.68, index: 26 },
    { start_stamp: new Date(2016, 7, 10), price: 666.73, index: 27 },
    { start_stamp: new Date(2016, 7, 17), price: 621.54, index: 28 },
    { start_stamp: new Date(2016, 7, 24), price: 607.6, index: 29 },
    { start_stamp: new Date(2016, 7, 31), price: 617.88, index: 30 },
    { start_stamp: new Date(2016, 8, 7), price: 675.88, index: 31 },
    { start_stamp: new Date(2016, 8, 14), price: 614.06, index: 32 },
    { start_stamp: new Date(2016, 8, 21), price: 608.49, index: 33 },
    { start_stamp: new Date(2016, 8, 28), price: 611.41, index: 34 },
    { start_stamp: new Date(2016, 9, 4), price: 590.0, index: 35 },
    { start_stamp: new Date(2016, 9, 11), price: 623.03, index: 36 },
    { start_stamp: new Date(2016, 9, 18), price: 736.45, index: 37 },
    { start_stamp: new Date(2016, 9, 25), price: 778.78, index: 38 },
    { start_stamp: new Date(2016, 10, 2), price: 827.68, index: 39 },
    { start_stamp: new Date(2016, 10, 9), price: 773.47, index: 40 },
    { start_stamp: new Date(2016, 10, 16), price: 769.36, index: 41 },
    { start_stamp: new Date(2016, 10, 23), price: 742.7, index: 42 },
    { start_stamp: new Date(2016, 10, 30), price: 776.16, index: 43 },
    { start_stamp: new Date(2016, 11, 6), price: 798.15, index: 44 },
    { start_stamp: new Date(2016, 11, 13), price: 656.57, index: 45 },
    { start_stamp: new Date(2016, 11, 20), price: 617.64, index: 46 },
    { start_stamp: new Date(2016, 11, 27), price: 627.52, index: 47 },
    { start_stamp: new Date(2016, 12, 4), price: 656.59, index: 48 },
    { start_stamp: new Date(2016, 12, 11), price: 636.7, index: 49 },
    { start_stamp: new Date(2016, 12, 18), price: 691.22, index: 50 },
    { start_stamp: new Date(2016, 12, 25), price: 660.67, index: 51 },
  ],
  month: [
    { start_stamp: new Date(2016, 12, 1), price: 523.5, index: 0 },
    { start_stamp: new Date(2016, 12, 2), price: 674.99, index: 1 },
    { start_stamp: new Date(2016, 12, 3), price: 623.5, index: 2 },
    { start_stamp: new Date(2016, 12, 4), price: 692.12, index: 3 },
    { start_stamp: new Date(2016, 12, 5), price: 600.12, index: 4 },
    { start_stamp: new Date(2016, 12, 6), price: 720.5, index: 5 },
    { start_stamp: new Date(2016, 12, 7), price: 702.5, index: 6 },
    { start_stamp: new Date(2016, 12, 8), price: 800.99, index: 7 },
    { start_stamp: new Date(2016, 12, 9), price: 923.5, index: 8 },
    { start_stamp: new Date(2016, 12, 10), price: 960.12, index: 9 },
    { start_stamp: new Date(2016, 12, 11), price: 930.12, index: 10 },
    { start_stamp: new Date(2016, 12, 12), price: 990.5, index: 11 },
    { start_stamp: new Date(2016, 12, 13), price: 1002.5, index: 12 },
    { start_stamp: new Date(2016, 12, 14), price: 1200.99, index: 13 },
    { start_stamp: new Date(2016, 12, 15), price: 1140.5, index: 14 },
    { start_stamp: new Date(2016, 12, 16), price: 990.12, index: 15 },
    { start_stamp: new Date(2016, 12, 17), price: 920.12, index: 16 },
    { start_stamp: new Date(2016, 12, 18), price: 800.5, index: 17 },
    { start_stamp: new Date(2016, 12, 19), price: 820.5, index: 18 },
    { start_stamp: new Date(2016, 12, 20), price: 801.99, index: 19 },
    { start_stamp: new Date(2016, 12, 21), price: 759.5, index: 20 },
    { start_stamp: new Date(2016, 12, 22), price: 643.12, index: 21 },
    { start_stamp: new Date(2016, 12, 23), price: 659.12, index: 22 },
    { start_stamp: new Date(2016, 12, 24), price: 702.5, index: 23 },
    { start_stamp: new Date(2016, 12, 25), price: 701.5, index: 24 },
    { start_stamp: new Date(2016, 12, 26), price: 720.99, index: 25 },
    { start_stamp: new Date(2016, 12, 27), price: 630.5, index: 26 },
    { start_stamp: new Date(2016, 12, 28), price: 598.12, index: 27 },
    { start_stamp: new Date(2016, 12, 29), price: 650.12, index: 28 },
    { start_stamp: new Date(2016, 12, 30), price: 702.5, index: 29 },
  ],
  week: [
    { start_stamp: new Date(2016, 12, 25), price: 1002.5, index: 0 },
    { start_stamp: new Date(2016, 12, 26), price: 1200.99, index: 1 },
    { start_stamp: new Date(2016, 12, 27), price: 523.5, index: 2 },
    { start_stamp: new Date(2016, 12, 28), price: 492.12, index: 3 },
    { start_stamp: new Date(2016, 12, 29), price: 200.12, index: 4 },
    { start_stamp: new Date(2016, 12, 30), price: 320.5, index: 5 },
    { start_stamp: new Date(2016, 12, 31), price: 200.12, index: 6 },
  ],
  day: [
    { start_stamp: new Date(2016, 12, 31, 1), price: 523.5, index: 0 },
    { start_stamp: new Date(2016, 12, 31, 2), price: 674.99, index: 1 },
    { start_stamp: new Date(2016, 12, 31, 3), price: 623.5, index: 2 },
    { start_stamp: new Date(2016, 12, 31, 4), price: 694.5, index: 3 },
    { start_stamp: new Date(2016, 12, 31, 5), price: 600.12, index: 4 },
    { start_stamp: new Date(2016, 12, 31, 6), price: 720.5, index: 5 },
    { start_stamp: new Date(2016, 12, 31, 7), price: 745.5, index: 6 },
    { start_stamp: new Date(2016, 12, 31, 8), price: 800.99, index: 7 },
    { start_stamp: new Date(2016, 12, 31, 9), price: 820.5, index: 8 },
    { start_stamp: new Date(2016, 12, 31, 10), price: 731.5, index: 9 },
    { start_stamp: new Date(2016, 12, 31, 11), price: 523.5, index: 10 },
    { start_stamp: new Date(2016, 12, 31, 12), price: 474.99, index: 11 },
    { start_stamp: new Date(2016, 12, 31, 13), price: 523.5, index: 12 },
    { start_stamp: new Date(2016, 12, 31, 14), price: 194.5, index: 13 },
    { start_stamp: new Date(2016, 12, 31, 15), price: 200.12, index: 14 },
    { start_stamp: new Date(2016, 12, 31, 16), price: 220.5, index: 15 },
    { start_stamp: new Date(2016, 12, 31, 17), price: 345.5, index: 16 },
    { start_stamp: new Date(2016, 12, 31, 18), price: 400.99, index: 17 },
    { start_stamp: new Date(2016, 12, 31, 19), price: 520.5, index: 18 },
    { start_stamp: new Date(2016, 12, 31, 20), price: 431.5, index: 19 },
    { start_stamp: new Date(2016, 12, 31, 21), price: 445.5, index: 20 },
    { start_stamp: new Date(2016, 12, 31, 22), price: 400.99, index: 21 },
    { start_stamp: new Date(2016, 12, 31, 23), price: 420.5, index: 22 },
    { start_stamp: new Date(2016, 12, 31, 24), price: 431.5, index: 23 },
  ],
};

const FIXTURES_ARRAY = [
  Fixtures.getMinutesForGraph(),
  Fixtures.getHoursForGraph(),
  Fixtures.getDaysForGraph(),
  Fixtures.getWeeksForGraph(),
  Fixtures.getMonthsForGraph(),
];

const getDaysIn = {
  day: 24,
  week: 7,
  month: 30,
  year: 52,
};

const indexToKeySelector = index => {
  switch (index) {
    case 0:
      return 'day';
    case 1:
      return 'week';
    case 2:
      return 'month';
    default:
      return 'year';
  }
};

const averagePrice = pricePoints => {
  const prices = pricePoints.map(pricePoint => pricePoint.price);
  if (prices.length === 0) {
    return 0;
  }

  return Math.ceil(prices.reduce((p, c) => p + c, 0) / prices.length) / 100;
};

class HistoricalPrices extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedInterval: 2,
      graphData: { data: undefined, max: undefined, min: undefined },
      currentDisplayedPrice: 0,
      currentDisplayedDate: new Date(),
      isAveragePrice: true,
      domainCeiling: 0,
      fixtures: Fixtures.getMonthsForGraph(),
    };

    this.data = {};

    this.updateGraphFilterPoints = this.updateGraphFilterPoints.bind(this);
    this.handleIntervalOnPress = this.handleIntervalOnPress.bind(this);
    this.updatePriceAndDate = this.updatePriceAndDate.bind(this);
  }

  async componentDidMount() {
    /* TODO: uncomment and delete next line once live data is working */
    // const retrievedData = await this.getPriceGraphData();
    const retrievedData = data;

    /*
      Convert received data into format:
      {data: [...], max: {...}, min: {...}}
    */
    const fullData = Object.assign(
      {},
      ...Object.keys(retrievedData).map(interval => {
        let max;
        let min;
        if (retrievedData[interval]) {
          [max, min] = retrievedData[interval].reduce(
            (minMax, current) => {
              if (minMax[0].price < current.price) {
                return [current, minMax[1]];
              } else if (minMax[1].price > current.price) {
                return [minMax[0], current];
              }
              return minMax;
            },
            [retrievedData[interval][0], retrievedData[interval][0]],
          );
        }

        return {
          [interval]: { data: retrievedData[interval], max, min },
        };
      }),
    );

    this.updateData(fullData);
  }

  /*
    Function that get's the data and transforms it so that it's usable by Victory
  */
  async getPriceGraphData() {
    const { dispatch, productId: id } = this.props;

    const graphData = await dispatch(getGraphData(id));
    return graphData;
  }

  handleIntervalOnPress(index) {
    const interval = indexToKeySelector(index);
    this.averagePrice = averagePrice(this.data[interval].data);

    this.setState({
      selectedInterval: index,
      graphData: this.data[interval],
      domainCeiling: getDaysIn[interval],
      currentDisplayedPrice: this.averagePrice,
      isAveragePrice: true,
    });
  }

  updateData(newData) {
    this.data = newData;
    this.averagePrice = averagePrice(newData.month.data);

    this.setState({
      graphData: newData.month,
      currentDisplayedPrice: this.averagePrice,
      domainCeiling: getDaysIn.month,
    });
  }

  updatePriceAndDate(price, date) {
    if (this.state.isAveragePrice) {
      this.setState({
        isAveragePrice: false,
      });
    }

    this.setState({
      currentDisplayedDate: date,
      currentDisplayedPrice: price,
    });
  }

  updateGraphFilterPoints(index) {
    this.setState({ fixtures: FIXTURES_ARRAY[index] });
    this.handleIntervalOnPress(index);
  }

  renderPriceGraph() {
    const { graphData, domainCeiling } = this.state;
    /* TODO: uncomment once live data is working */
    const { disableScrolling, enableScrolling } = this.props;

    // return graphData.data.length < MIN_NUMBER_OF_POINTS ? (

    return <InsufficientDataPriceGraph />;
    // ) : (
    //   <PriceGraph
    //     graphData={graphData}
    //     disableScrolling={disableScrolling}
    //     enableScrolling={enableScrolling}
    //     domainCeiling={domainCeiling}
    //     currentDisplayedPrice={roundToFixed(this.state.currentDisplayedPrice)}
    //     updatePriceAndDate={this.updatePriceAndDate}
    //     averagePrice={this.averagePrice || 0}
    //     range={(graphData.max.price - graphData.min.price) / 100}
    //   />
    // );

    return <InsufficientDataPriceGraph />;
  }

  render() {
    const {
      graphData,
      isAveragePrice,
      currentDisplayedDate,
      currentDisplayedPrice,
      selectedInterval,
    } = this.state;

    return graphData.data ? (
      <View style={styles.historicalContainer}>
        <ChartsHeader
          lastSoldPrice={
            graphData.data.length < MIN_NUMBER_OF_POINTS
              ? 0
              : this.props.lastSoldPrice
          }
          isAveragePrice={isAveragePrice}
          currentDisplayedDate={currentDisplayedDate}
          // currentDisplayedPrice={
          //   graphData.data.length < MIN_NUMBER_OF_POINTS
          //     ? 0
          //     : currentDisplayedPrice
          // }
          currentDisplayedPrice={0}
          updateGraphFilterPoints={this.updateGraphFilterPoints}
          graphType={selectedInterval}
        />

        {this.renderPriceGraph()}
        {/* TODO handle hide if insufficient data */}
        {/*<GraphIntervalSelection data={this.state.fixtures} />*/}
      </View>
    ) : (
      <View style={styles.historicalContainer}>
        <View style={styles.loader}>
          <SpinningCircleLoader />
        </View>
      </View>
    );
  }
}

HistoricalPrices.propTypes = {
  dispatch: PropTypes.func.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  disableScrolling: PropTypes.func,
  enableScrolling: PropTypes.func,
  productId: PropTypes.number.isRequired,
};

HistoricalPrices.defaultProps = {
  disableScrolling: () => {},
  enableScrolling: () => {},
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(HistoricalPrices);
