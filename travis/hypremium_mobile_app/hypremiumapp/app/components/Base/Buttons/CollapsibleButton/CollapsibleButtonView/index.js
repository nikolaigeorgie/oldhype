import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';

class CollapsibleButtonView extends PureComponent {
  render() {
    return (
      <TouchableOpacity style={styles.container} onPress={this.props.onPress}>
        <Text>{this.props.text}</Text>
        <Image style={styles.image} source={Images.downFilterArrow} />
      </TouchableOpacity>
    );
  }
}

CollapsibleButtonView.propTypes = {
  text: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default CollapsibleButtonView;
