import React, { PureComponent } from 'react';
import { View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../themes/Images';
import styles from './styles';

class ViewingsView extends PureComponent {
  render() {
    const { height, width } = this.props;
    return (
      <View style={this.props.style}>
        <Image
          source={Images.eyeIcon}
          style={{ height, width }}
          resizeMode="contain"
        />
        <Text style={styles.viewsText} numberOfLines={1}>
          {this.props.weeklyView}
        </Text>
      </View>
    );
  }
}

ViewingsView.propTypes = {
  weeklyView: PropTypes.string.isRequired,
  style: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};
export default ViewingsView;
