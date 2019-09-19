import React, { Component } from 'react';
import { TouchableWithoutFeedback, ImageBackground, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ReleasesListItemView extends Component {
  render() {
    return (
      <TouchableWithoutFeedback onPress={this.props.onPress}>
        <View
          style={[
            styles.shadowContainer,
            { backgroundColor: this.props.backgroundColor },
          ]}
          onPress={this.props.onPress}
        >
          <View
            style={[
              styles.mainContainer,
              {
                width: this.props.width,
                height: this.props.height,
              },
            ]}
            ref={`ReleaseList${this.props.item.id}`}
          >
            <ImageBackground
              source={{ uri: this.props.item.images[0] }}
              style={styles.image}
              resizeMode="cover"
            >
              {this.props.children}
            </ImageBackground>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ReleasesListItemView.propTypes = {
  item: PropTypes.shape({
    images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
  backgroundColor: PropTypes.string.isRequired,
};

export default ReleasesListItemView;
