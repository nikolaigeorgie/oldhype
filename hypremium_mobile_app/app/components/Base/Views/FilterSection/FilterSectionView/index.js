import React, { PureComponent } from 'react';
import {
  ScrollView,
  Image,
  Text,
  View,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';

class FilterSectionView extends PureComponent {
  render() {
    const { selectionViewIsVisible } = this.props;

    const downArrowContainerStyle = selectionViewIsVisible
      ? styles.downArrowContainerSmall
      : styles.downArrowContainerLarge;

    return (
      <ScrollView scrollEnabled={false} style={styles.scrollViewContainer}>
        <TouchableWithoutFeedback onPress={this.props.onPress}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerLabel}>{this.props.headerLabel}</Text>
            <Text style={styles.subtitleLabel}>{this.props.subtitleLabel}</Text>
          </View>
        </TouchableWithoutFeedback>
        <View style={styles.childrenContainer}>{this.props.children}</View>
        <TouchableOpacity
          style={downArrowContainerStyle}
          onPress={this.props.onPress}
        >
          <Image
            style={[
              styles.downArrow,
              { transform: [{ rotate: `${this.props.arrowDegree}deg` }] },
            ]}
            source={Images.downFilterArrow}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={styles.separator} />
      </ScrollView>
    );
  }
}

FilterSectionView.propTypes = {
  children: PropTypes.node.isRequired,
  onPress: PropTypes.func.isRequired,
  headerLabel: PropTypes.string.isRequired,
  subtitleLabel: PropTypes.string.isRequired,
  arrowDegree: PropTypes.number.isRequired,
  selectionViewIsVisible: PropTypes.bool.isRequired,
};

export default FilterSectionView;
