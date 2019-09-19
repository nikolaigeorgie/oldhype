import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../../themes';
import AnimatedDeletableView from '../../../../Views/AnimatedDeletableView';
import componentStyles from './../../styles.base';
import styles from './styles';

class RecentSearchesItemPlainView extends PureComponent {
  render() {
    const {
      searchText,
      closeModal,
      deleteSearchQuery,
      itemVisibility,
    } = this.props;

    return (
      <AnimatedDeletableView
        styles={componentStyles.mainContainer}
        animatedValue={itemVisibility}
      >
        <TouchableOpacity
          onPress={closeModal}
          style={componentStyles.touchableContainer}
        >
          <View style={styles.textContainer}>
            <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
              {searchText}
            </Text>
          </View>
          <TouchableOpacity
            onPress={deleteSearchQuery}
            style={componentStyles.closeImageContainer}
          >
            <Image
              style={componentStyles.closeImage}
              source={Images.failedIcon}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </AnimatedDeletableView>
    );
  }
}

RecentSearchesItemPlainView.propTypes = {
  searchText: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  deleteSearchQuery: PropTypes.func.isRequired,
  itemVisibility: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

export default RecentSearchesItemPlainView;
