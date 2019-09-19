import React, { Component } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { VictoryGroup, VictoryArea } from 'victory-native';
import SVG, { G } from 'react-native-svg';
import { Colors, Scaled } from '../../../../../themes/index';
import styles from './styles';

const { width, height } = Scaled.screen;
const TOP_GRAPH_PADDING = height * 0.06;
// Range padding for the graph, not stylistic padding
const TOP_GRAPH_SPACE = 50;
const BOTTOM_GRAPH_SPACE = 150;

const renderInsufficientDataText = () => (
  <View style={styles.textContainer}>
    <Text style={styles.text}>Insufficient data for this interval</Text>
  </View>
);

class InsufficientDataPriceGraphView extends Component {
  render() {
    const {
      data: {
        data,
        max: { price: maxPrice },
        min: { price: minPrice },
      },
    } = this.props;
    const minY = minPrice - BOTTOM_GRAPH_SPACE;
    const maxY = maxPrice - TOP_GRAPH_SPACE;

    return (
      <View
        style={styles.container}
        onStartShouldSetResponder={this.handleTouchStart}
        onResponderMove={this.handleDrag}
        onResponderRelease={this.handleTouchEnd}
      >
        <SVG viewBox="0 0 1 1">
          <VictoryGroup
            style={styles.chart}
            padding={{ top: TOP_GRAPH_PADDING }}
            width={width}
            height={height * 0.5}
            animate={{ duration: 500 }}
            domain={{ x: [1, 30], y: [minY, maxY] }}
          >
            <VictoryArea
              groupComponent={<G />}
              data={data}
              style={{
                data: {
                  fill: Colors.white,
                  stroke: Colors.HLighterGray,
                  strokeWidth: 1,
                },
              }}
              x="index"
              y="price"
            />
          </VictoryGroup>
          {renderInsufficientDataText()}
        </SVG>
      </View>
    );
  }
}

InsufficientDataPriceGraphView.propTypes = {
  data: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        price: PropTypes.number,
        index: PropTypes.number,
        date: PropTypes.instanceOf(Date),
      }),
    ).isRequired,
    max: PropTypes.shape({
      price: PropTypes.number,
    }).isRequired,
    min: PropTypes.shape({
      price: PropTypes.number,
    }).isRequired,
  }).isRequired,
};

export default InsufficientDataPriceGraphView;
