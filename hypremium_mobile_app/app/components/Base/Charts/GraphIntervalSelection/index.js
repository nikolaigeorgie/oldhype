import React, { Component } from 'react';
import { FlatList, View, TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import normalStyles from './normalStyles';
import lightTintStyles from './lightTintStyles';
import Scaled from '../../../../themes/Scaled';

class GraphIntervalSelection extends Component {
  constructor(props) {
    super(props);

    this.styles = props.isLightTint ? lightTintStyles : normalStyles;
  }
  renderItem(item, index) {
    const isSelected = index === this.props.selectedInterval;
    const textStyle = isSelected
      ? this.styles.sortOptionTextSelected
      : this.styles.sortOptionText;

    const buttonStyle = isSelected
      ? this.styles.sortOptionButtonSelected
      : this.styles.sortOptionButton;

    return (
      <TouchableOpacity
        style={{ width: this.props.itemWidth }}
        onPress={() => this.props.onPress(index)}
      >
        <View style={buttonStyle}>
          <Text style={textStyle} key={item.key}>
            {item.key}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <FlatList
        scrollEnabled={false}
        snapToAlignment="center"
        contentContainerStyle={[this.styles.contentContainer]}
        style={[this.styles.mainContainer]}
        data={this.props.data}
        horizontal
        renderItem={({ item, index }) => this.renderItem(item, index)}
      />
    );
  }
}

GraphIntervalSelection.propTypes = {
  onPress: PropTypes.func.isRequired,
  selectedInterval: PropTypes.number,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
    }),
  ).isRequired,
  itemWidth: PropTypes.number,
  isLightTint: PropTypes.bool,
};

GraphIntervalSelection.defaultProps = {
  isLightTint: false,
  itemWidth: Scaled.screen.width * 0.13,
  selectedInterval: -1,
  onPress: () => {},
};

export default GraphIntervalSelection;
