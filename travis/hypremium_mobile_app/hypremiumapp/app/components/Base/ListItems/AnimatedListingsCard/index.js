import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import FastImage from '../../../FastImage';
import styles from './styles';

class AnimatedListingsCard extends PureComponent {
  render() {
    const NEGATIVE_TOP_MARGIN_OFFSET = -25;
    const SPACE_BETWEEN = 13;
    const OUTER_MARGIN = 5;
    const BOTTOM_SPACING = 25;

    const { index } = this.props;
    const marginTop = index % 2 ? NEGATIVE_TOP_MARGIN_OFFSET : 0;
    const marginLeft = index % 2 ? SPACE_BETWEEN / 2 : OUTER_MARGIN;
    const marginRight = index % 2 ? OUTER_MARGIN : SPACE_BETWEEN / 2;
    const marginBottom = BOTTOM_SPACING;

    return (
      <TouchableOpacity
        onPress={this.props.onPress}
        style={
          this.props.isGridView
            ? [
                styles.gridViewContainer,
                { marginTop, marginLeft, marginRight, marginBottom },
              ]
            : styles.containerView
        }
      >
        {!this.props.isGridView && (
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{this.props.title.toUpperCase()}</Text>
          </View>
        )}
        <FastImage
          style={[styles.imageStyle]}
          source={{ uri: this.props.imageSource }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }
}

AnimatedListingsCard.propTypes = {
  title: PropTypes.string.isRequired,
  imageSource: PropTypes.string.isRequired,
  isGridView: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
  index: PropTypes.number.isRequired,
};

export default AnimatedListingsCard;
