import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import styles from './styles';

class IssuesButton extends Component {
  render() {
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={this.props.onPress}
        >
          <View style={styles.headerTextContainer}>
            <Text style={styles.text}>NEW WITH ISSUES</Text>
            <Image
              source={Images.arrowDown}
              style={styles.downArrow}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.itemCountText}>
            {this.props.count} ITEM{this.props.count === 1 ? '' : 'S'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
}

IssuesButton.propTypes = {
  onPress: PropTypes.func.isRequired,
  count: PropTypes.number.isRequired,
};

export default IssuesButton;
