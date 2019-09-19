import React, { Component } from 'react';
import SVG from 'react-native-svg';
import PropTypes from 'prop-types';
import { VictoryTheme, VictoryArea, VictoryGroup } from 'victory-native';
import { StyleSheet, Text, View, Dimensions } from 'react-native';

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  chart: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: 'black',
    padding: 40,
  },
});

class PriceLineChart extends Component {
  constructor(props) {
    super(props);
    this.state = {
      focus: this.props.data[0].date,
      oldX: this.props.data[0].date,
      width: Dimensions.get('window').width * 0.9,
    };

    this.getPoints = this.getPoints.bind(this);
    this.onMove = this.onMove.bind(this);
    this.xToTime = this.xToTime.bind(this);
    this.priceAtTime = this.priceAtTime.bind(this);
    this.endSwipe = this.endSwipe.bind(this);
  }

  onMove(x) {
    const newX = this.xToTime(this.state.oldX, x - this.state.dragStart);
    this.setState(
      Object.assign(this.state, {
        focus: newX,
      }),
    );
  }

  getPoints() {
    const res = this.props.data.map(p => ({ x: p.date, y: p.price }));
    return res;
  }

  // converts the dx of the touch to a change in time.
  xToTime(x, dx) {
    const min = this.props.data[0].date;
    const max = this.props.data[this.props.data.length - 1].date;
    const range = Math.abs(min.getTime() - max.getTime());
    const percentage = dx / this.state.width;
    const relative = range * percentage;

    let result = new Date(x);
    result.setTime(result.getTime() + relative);
    result = result > min ? result : min;
    result = result < max ? result : max;
    return result;
  }

  priceAtTime(time) {
    const { data } = this.props;

    // Finding the indexes to tween between.
    let index;
    for (let pointI = 0; pointI < data.length; pointI += 1) {
      if (time < data[pointI].date) {
        index = pointI - 1;
        break;
      }
    }
    index = index === undefined ? data.length - 1 : index;

    const dates = {
      first: data[index],
      second: data[index + 1],
    };

    // if value is at end return first to simplify outofbounds logic
    if (dates.second === undefined) {
      return {
        value: dates.first.price,
        change: 0,
      };
    }

    // tween value. There is probably some library to map a time domain to price range
    const range = dates.second.date.getTime() - dates.first.date.getTime();
    const distance = time.getTime() - dates.first.date.getTime();
    const percentage = distance / range;

    return {
      value:
        (dates.second.price - dates.first.price) * percentage +
        dates.first.price,
      change: dates.second.price - dates.first.price,
    };
  }

  endSwipe() {
    this.setState({
      oldX: this.state.focus,
    });
  }

  render() {
    const highlightedPrice = this.priceAtTime(this.state.focus);

    const changeToColor = change => {
      if (change > 0) {
        return 'green';
      } else if (change < 0) {
        return 'red';
      }
      return 'black';
    };

    return (
      <View
        style={style.container}
        onStartShouldSetResponder={evt => {
          this.setState({
            dragStart: evt.nativeEvent.locationX,
            oldX: this.state.focus,
          });
          return true;
        }}
        onResponderMove={evt => {
          this.onMove(evt.nativeEvent.locationX);
        }}
        onResponderRelease={() => {
          this.endSwipe();
        }}
      >
        <Text style={{ color: changeToColor(highlightedPrice.change) }}>
          {`${this.state.focus
            .toISOString()
            .substring(0, 10)}: $${highlightedPrice.value.toFixed(2)}`}
        </Text>

        <SVG viewBox="0 0 1 1">
          <VictoryGroup
            style={style.chart}
            scale={{ x: 'time' }}
            // domainPadding={{ y: [5, 5], x: [0, 5] }}
            padding={0}
          >
            <VictoryArea data={this.getPoints(this.props)} />

            <VictoryArea
              padding={0}
              theme={VictoryTheme.material}
              style={{
                data: {
                  stroke: changeToColor(highlightedPrice.change),
                  strokeWidth: 10,
                  strokeLinecap: 'round',
                  fill: 'rgba(247,247,247,1)',
                },
              }}
              // groupComponent={
              //   <VictoryClipContainer clipPadding={{ top: 5, right: 15 }} />
              // }
              // // style={{
              // //     data: {
              // //         stroke: 'rgba(0, 0, 0, 0.1)',
              // //         strokeWidth: 1,
              // //         strokeLinecap: 'round',
              // //         fill: 'rgba(247,247,247,1)',
              // //     },
              // // }}
              data={[
                { x: this.state.focus, y: highlightedPrice.value + 0.1 },
                { x: this.state.focus, y: highlightedPrice.value - 0.1 },
              ]}
            />
          </VictoryGroup>
        </SVG>
      </View>
    );
  }
}

PriceLineChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      x: PropTypes.number,
      y: PropTypes.number,
    }),
  ).isRequired,
  enableScrolling: PropTypes.func.isRequired,
  disableScrolling: PropTypes.func.isRequired,
};

export default PriceLineChart;
