import React, { PureComponent } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../themes';
import styles from './styles';

class SettingsListHeaderTouchable extends PureComponent {
  render() {
    return (
      <View style={[styles.mainContainer, { marginTop: this.props.marginTop }]}>
        <TouchableOpacity
          style={styles.itemsContainer}
          onPress={this.props.onPress}
        >
          <Text style={styles.text}>{this.props.item.title}</Text>
          <Image
            style={[styles.image, this.props.item.imageStyles]}
            source={this.props.item.image || Images.plusIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={styles.line} />
      </View>
    );
  }
}

SettingsListHeaderTouchable.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.number,
    imageStyles: PropTypes.object,
    title: PropTypes.string,
  }),
  marginTop: PropTypes.number,
  onPress: PropTypes.func.isRequired,
};

SettingsListHeaderTouchable.defaultProps = {
  item: { image: null, title: '', imageStyles: {} },
  marginTop: 0,
};

export default SettingsListHeaderTouchable;
