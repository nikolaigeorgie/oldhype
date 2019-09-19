import React, { PureComponent } from 'react';
import { ScrollView, Text, Image, View, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Images, Fonts } from '../../../../../themes';
import styles from './styles';

class CollapsibleSectionView extends PureComponent {
  renderAllText() {
    if (this.props.isAllSelected) {
      return 'NONE';
    }
    return 'ALL';
  }

  render() {
    return (
      <ScrollView scrollEnabled={false} style={styles.scrollViewContainer}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            style={styles.dropDownContainer}
            onPress={this.props.onPress}
          >
            <Text style={styles.headerLabel}>{this.props.headerLabel}</Text>
            <Image
              style={[
                styles.downArrow,
                { transform: [{ rotate: `${this.props.arrowDegree}deg` }] },
              ]}
              source={Images.downFilterArrow}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.allButtonContainer}
            onPress={this.props.allSelected}
            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          >
            {this.props.allVisible && (
              <Text
                style={[
                  styles.allText,
                  this.props.boldAll ? { fontFamily: Fonts.type.black } : {},
                ]}
              >
                {this.renderAllText()}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.separator} />
        {this.props.children}
      </ScrollView>
    );
  }
}

CollapsibleSectionView.propTypes = {
  children: PropTypes.node.isRequired,
  onPress: PropTypes.func.isRequired,
  headerLabel: PropTypes.string.isRequired,
  arrowDegree: PropTypes.number.isRequired,
  allSelected: PropTypes.func.isRequired,
  allVisible: PropTypes.bool.isRequired,
  boldAll: PropTypes.bool.isRequired,
  selectionViewIsVisible: PropTypes.bool.isRequired,
  isAllSelected: PropTypes.bool.isRequired,
};

export default CollapsibleSectionView;
