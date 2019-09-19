/* eslint-disable react/no-typos */
import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { VictoryGroup, VictoryArea } from 'victory-native';
import SVG, { G } from 'react-native-svg';
import PropTypes from 'prop-types';
import { Colors, Scaled } from '../../../../themes/index';
import styles from './styles';

const { width, height } = Scaled.screen;
const TOP_GRAPH_PADDING = height * 0.06;
let TOP_GRAPH_SPACE = 0;
let BOTTOM_GRAPH_SPACE = 0;

// TODO: Make sure that bottom and top scaling
// works with real data

class PriceGraph extends Component {
  constructor(props) {
    super(props);

    TOP_GRAPH_SPACE = props.range * 0.05;
    BOTTOM_GRAPH_SPACE = props.range * 0.15;

    this.state = {
      focus: undefined,
      focusX: undefined,
      startPoint: undefined,
      numberOfDataPoints: 0,
      dragging: false,
      minY: Math.max(0, props.graphData.min.price / 100 - BOTTOM_GRAPH_SPACE),
      maxY: props.graphData.max.price / 100 + TOP_GRAPH_SPACE,
      viewHeight: 0,
    };

    this.xToTime = this.xToTime.bind(this);
    this.priceAt = this.priceAt.bind(this);
    this.handleTouchStart = this.handleTouchStart.bind(this);
    this.handleTouchEnd = this.handleTouchEnd.bind(this);
    this.handleDrag = this.handleDrag.bind(this);
    this.calculateDotY = this.calculateDotY.bind(this);
    this.getViewHeight = this.getViewHeight.bind(this);
    this.renderLineAndDot = this.renderLineAndDot.bind(this);
    this.setAveragePrice = this.setAveragePrice.bind(this);
  }

  componentDidMount() {
    this.setAveragePrice();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.numberOfDataPoints !== this.state.numberOfDataPoints) {
      this.setAveragePrice();
    }
  }

  /* 
  Reset state on received new set of data
  */
  static getDerivedStateFromProps(nextProps, state) {
    if (nextProps.domainCeiling !== state.numberOfDataPoints) {
      return {
        numberOfDataPoints: nextProps.domainCeiling,
        minY: Math.min(
          0,
          nextProps.graphData.min.price / 100 - BOTTOM_GRAPH_SPACE,
        ),
        maxY: nextProps.graphData.max.price / 100 + TOP_GRAPH_SPACE,
      };
    }
    return null;
  }

  /* Get the height on any view in pixels, just add as onLayout prop */
  getViewHeight(event) {
    this.setState({ viewHeight: event.nativeEvent.layout.height });
  }

  setAveragePrice() {
    const {
      averagePrice,
      graphData: { data },
    } = this.props;
    const { numberOfDataPoints } = this.state;
    const [leftPoint, rightPoint] = data.reduce(
      (resultValues, currentPoint, index, graphData) => {
        const leftPrice = resultValues[0].price / 100;
        const rightPrice = resultValues[1].price / 100;
        if (
          (leftPrice <= averagePrice && rightPrice > averagePrice) ||
          (leftPrice >= averagePrice && rightPrice < averagePrice)
        ) {
          return resultValues;
        }

        return [graphData[index], graphData[index + 1]];
      },
      [data[0], data[1]],
    );
    const percentOfAverageFromLeft =
      (averagePrice - leftPoint.price / 100) /
      (rightPoint.price / 100 - leftPoint.price / 100);
    const leftPointX = (leftPoint.index / numberOfDataPoints) * width;
    const rightPointX = (rightPoint.index / numberOfDataPoints) * width;
    const averagePointX =
      (rightPointX - leftPointX) * percentOfAverageFromLeft + leftPointX;
    const averagePointDate = this.xToTime(averagePointX);
    this.setState({ focus: averagePointDate, focusX: averagePointX });
  }

  xToTime(x) {
    const { data } = this.props.graphData;
    const min = new Date(data[0].start_stamp).getTime();
    const max = new Date(data[data.length - 1].start_stamp).getTime();
    const range = Math.abs(max - min);
    const relativeTime = range * (x / width);

    return new Date(relativeTime > 0 ? min + relativeTime : min);
  }

  priceAt(time, x) {
    const { data } = this.props.graphData;

    // Finding the indices that the current point lies between
    let index = data.length - 1;
    for (let pointI = 0; pointI < data.length; pointI += 1) {
      if (time < new Date(data[pointI].start_stamp)) {
        index = pointI - 1;
        break;
      }
    }

    const dates = {
      first: data[index],
      second: data[index + 1],
    };

    // If value is at either end return here accordingly
    if (dates.second === undefined) {
      return dates.first.price / 100;
    } else if (dates.first === undefined) {
      return data[0].price / 100;
    }

    // Calculate and return the price at the given x
    const totalDistance =
      new Date(data[data.length - 1].start_stamp).getTime() -
      new Date(data[0].start_stamp).getTime();
    const firstX =
      ((new Date(dates.first.start_stamp).getTime() -
        new Date(data[0].start_stamp).getTime()) /
        totalDistance) *
      width;
    const secondX =
      ((new Date(dates.second.start_stamp).getTime() -
        new Date(data[0].start_stamp).getTime()) /
        totalDistance) *
      width;
    const rise = dates.second.price / 100 - dates.first.price / 100;
    const run = secondX - firstX;

    return ((x - firstX) * rise) / run + dates.first.price / 100;
  }

  handleTouchStart(event) {
    this.setState(
      {
        focus: this.xToTime(event.nativeEvent.locationX),
        focusX: event.nativeEvent.locationX,
        startPoint: event.nativeEvent,
      },
      () =>
        this.props.updatePriceAndDate(this.highlightedPrice, this.state.focus),
    );

    return true;
  }

  handleDrag(event) {
    const { startPoint, dragging, focusX } = this.state;
    if (focusX === event.nativeEvent.locationX) return;

    /*
      Once you've dragged at least 10 pixels from the start point, check
      which direction you are primarily dragging to and disable accordingly
    */
    if (startPoint && !dragging) {
      const currentPoint = event.nativeEvent;
      const { locationX: x1, locationY: y1 } = startPoint;
      const { locationX: x2, locationY: y2 } = currentPoint;
      const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

      if (distance > 10) {
        if (Math.abs(x2 - x1) / Math.abs(y2 - y1) > 2) {
          this.props.disableScrolling();
          this.setState({
            dragging: true,
          });
        } else {
          this.setState({
            startPoint: undefined,
          });
        }
      }
    }

    this.setState(
      {
        focus: this.xToTime(event.nativeEvent.locationX),
        focusX: event.nativeEvent.locationX,
      },
      this.props.updatePriceAndDate(this.highlightedPrice, this.state.focus),
    );
  }

  handleTouchEnd() {
    this.props.enableScrolling();
    this.setState({
      startPoint: undefined,
      dragging: false,
    });
  }

  /*
    Returns the percentage that the given point is between 
    the min and max points
  */
  calculateDotY(price) {
    const { minY, maxY } = this.state;
    return (price - minY) / (maxY - minY);
  }

  renderLineAndDot() {
    const dotHeight = this.calculateDotY(this.highlightedPrice);

    return (
      <View
        style={[styles.currentPriceLineContainer, { left: this.state.focusX }]}
        onLayout={this.getViewHeight}
      >
        {this.state.dragging && (
          <View style={styles.priceContainer}>
            <Text>${this.props.currentDisplayedPrice}</Text>
          </View>
        )}
        <View style={styles.currentPriceDotOuterLevel}>
          <View style={styles.currentPriceDotSecondGreen}>
            <View style={styles.currentPriceDotThirdGreen}>
              <View style={styles.currentPriceDotInnerLevel} />
            </View>
          </View>
        </View>
        <View
          style={[
            styles.currentPriceLine,
            {
              height: (this.state.viewHeight - TOP_GRAPH_PADDING) * dotHeight,
              backgroundColor: this.state.dragging
                ? Colors.HLighterGray
                : 'transparent',
            },
          ]}
        />
      </View>
    );
  }

  render() {
    const {
      graphData: { data },
    } = this.props;
    const { minY, maxY } = this.state;
    this.highlightedPrice = this.priceAt(this.state.focus, this.state.focusX);

    return (
      <View
        style={styles.container}
        onStartShouldSetResponder={this.handleTouchStart}
        onResponderMove={this.handleDrag}
        onResponderRelease={this.handleTouchEnd}
      >
        <SVG viewBox="0 0 1 1">
          {this.renderLineAndDot()}
          <VictoryGroup
            style={styles.chart}
            padding={{ top: TOP_GRAPH_PADDING }}
            width={width}
            height={height * 0.5}
            animate={{ duration: 500 }}
            domain={{ y: [minY, maxY] }}
          >
            <VictoryArea
              groupComponent={<G />}
              data={data}
              style={{
                data: {
                  fill: Colors.white,
                  stroke: Colors.green,
                  strokeWidth: 1.5,
                },
              }}
              x="index"
              y={point => point.price / 100}
            />
          </VictoryGroup>
        </SVG>
      </View>
    );
  }
}

PriceGraph.propTypes = {
  // eslint-disable-next-line
  domainCeiling: PropTypes.number.isRequired,
  graphData: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        price: PropTypes.number,
        index: PropTypes.number,
        start_stamp: PropTypes.date,
      }),
    ).isRequired,
    max: PropTypes.shape({
      price: PropTypes.number,
      index: PropTypes.number,
      start_stamp: PropTypes.date,
    }).isRequired,
    min: PropTypes.shape({
      price: PropTypes.number,
      index: PropTypes.number,
      start_stamp: PropTypes.date,
    }).isRequired,
  }).isRequired,
  enableScrolling: PropTypes.func.isRequired,
  disableScrolling: PropTypes.func.isRequired,
  updatePriceAndDate: PropTypes.func.isRequired,
  averagePrice: PropTypes.number.isRequired,
  range: PropTypes.number.isRequired,
  currentDisplayedPrice: PropTypes.string.isRequired,
};

export default PriceGraph;
