import React, { Component } from 'react';
import { FlatList, View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import styles from './styles';

class SmoothRulerSelector extends Component {
  constructor(props) {
    super(props);

    this.state = {
      rulerWidth: 0,
    };

    this.pricePoints = this.pricePoints.bind(this);
    this.renderStripe = this.renderStripe.bind(this);
  }

  pricePoints() {
    const { minValue, maxValue, distanceBetweenLines } = this.props;
    const min = minValue;
    const max = maxValue;

    const prices = [];
    for (let i = min; i <= max; i += distanceBetweenLines) {
      prices.push(i);
    }
    return prices;
  }

  renderStripe(price) {
    const { minValue, maxValue, distanceBetweenLines } = this.props;
    const isLongLine =
      price % (distanceBetweenLines * 10) === 0 ||
      price === minValue ||
      price === maxValue;

    return (
      <View style={{ alignItems: 'center', width: 15 }}>
        <View style={isLongLine ? styles.longLine : styles.line} />
        {isLongLine && <Text style={styles.text}>{price}</Text>}
      </View>
    );
  }

  getWidth(event) {
    const { width } = event.nativeEvent.layout;
    this.setState({ rulerWidth: width });
  }

  render() {
    return (
      <View
        style={styles.containerView}
        onLayout={event => this.getWidth(event)}
      >
        <Image
          source={Images.GreenArrowDownIcon}
          style={styles.arrow}
          resizeMode="contain"
        />
        <FlatList
          contentContainerStyle={{
            paddingLeft: this.state.rulerWidth / 2 - 2.2,
            paddingRight: this.state.rulerWidth / 2 - 12,
          }}
          data={this.pricePoints()}
          keyExtractor={item => `SmoothRulerSelector-${item}`}
          renderItem={({ item, index }) => this.renderStripe(item, index)}
          horizontal
          showsHorizontalScrollIndicator={false}
          onScroll={event => this.props.onViewableItemsChanged(event)}
          scrollEventThrottle={16}
          removeClippedSubviews={false}
        />
      </View>
    );
  }
}

SmoothRulerSelector.propTypes = {
  onViewableItemsChanged: PropTypes.func.isRequired,
  minValue: PropTypes.number,
  maxValue: PropTypes.number,
  distanceBetweenLines: PropTypes.number, // In case we want to change this value -> talked to nikolai and keeping as is for now
};

SmoothRulerSelector.defaultProps = {
  minValue: 20,
  maxValue: 99999,
  distanceBetweenLines: 5,
};

export default SmoothRulerSelector;
