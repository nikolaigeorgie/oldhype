/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  Animated,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import { Images, Colors } from '../../../../themes';
import styles from './styles';

class SearchBarView extends Component {
  render() {
    const {
      placeholder,
      searchText,
      searchForProduct,
      handleOnChangeText,
      animateSearchBar,
      clearText,
      dropSearchBar,
      shift,
      animatedValue,
      translate,
    } = this.props;

    return (
      <Animated.View style={[styles.animatedWrapper, translate]}>
        <Animated.View
          style={[
            styles.container,
            shift,
            {
              width: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: ['100%', '90%'],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <View style={styles.searchBarContainer}>
            <Image source={Images.searchTabUnselectedIcon} />
            <TextInput
              selectionColor={Colors.HMediumGray}
              style={styles.textInput}
              onFocus={animateSearchBar}
              value={searchText}
              onChangeText={handleOnChangeText}
              onSubmitEditing={searchForProduct}
              placeholder={placeholder}
              returnKeyType="search"
            />
            {searchText !== '' && (
              <TouchableWithoutFeedback onPress={clearText}>
                <Image
                  source={Images.redXIcon}
                  resizeMode="contain"
                  style={styles.xIcon}
                />
              </TouchableWithoutFeedback>
            )}
          </View>
        </Animated.View>
        <Animated.View
          style={[
            styles.animatedButtonWrapper,
            { opacity: animatedValue },
            shift,
          ]}
        >
          <TouchableOpacity style={styles.buttonStyles} onPress={dropSearchBar}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    );
  }
}

SearchBarView.propTypes = {
  animatedValue: PropTypes.shape({ _value: PropTypes.number.isRequired })
    .isRequired,
  shift: PropTypes.shape({
    transform: PropTypes.arrayOf(
      PropTypes.shape({
        translateX: PropTypes.shape({
          _interpolation: PropTypes.func.isRequired,
        }),
      }),
    ),
  }).isRequired,
  translate: PropTypes.shape({
    transform: PropTypes.arrayOf(
      PropTypes.shape({
        translateY: PropTypes.shape({
          _interpolation: PropTypes.func.isRequired,
        }),
      }),
    ),
  }).isRequired,
  handleOnChangeText: PropTypes.func.isRequired,
  searchText: PropTypes.string.isRequired,
  animateSearchBar: PropTypes.func.isRequired,
  clearText: PropTypes.func.isRequired,
  dropSearchBar: PropTypes.func.isRequired,
  searchForProduct: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
};

export default SearchBarView;
