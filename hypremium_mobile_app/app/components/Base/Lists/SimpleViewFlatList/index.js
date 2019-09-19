import React, { Component } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Image from '../../../FastImage/index';
import styles from './styles';
import SimpleLoaderSmall from '../../../Lottie/SimpleLoaderSmall/index';

class SimpleViewFlatList extends Component {
  render() {
    return (
      <View style={styles.containerView}>
        <FlatList
          keyboardDismissMode="on-drag"
          data={this.props.data}
          keyExtractor={item => item.id}
          numColumns={2}
          onEndReached={this.props.onEndReached}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <TouchableOpacity
                style={styles.imageContainer}
                onPress={() => {
                  this.props.onPress(item);
                }}
              >
                <Image
                  resizeMode="contain"
                  style={[styles.image]}
                  source={{ uri: item.photos[0] }}
                  renderIndicator={() => <SimpleLoaderSmall />}
                />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    );
  }
}

SimpleViewFlatList.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  onEndReached: PropTypes.func,
  onPress: PropTypes.func.isRequired,
};

SimpleViewFlatList.defaultProps = {
  onEndReached: () => {},
};

export default SimpleViewFlatList;
