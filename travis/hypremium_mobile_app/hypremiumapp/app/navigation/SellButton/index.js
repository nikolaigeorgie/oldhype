import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View, Image } from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../themes';
import styles from './styles';

const SellButton = props => {
  if (props.sellerStatus === 'approved') {
    return (
      <TouchableOpacity onPress={() => NavigationActions.sellAnItem()}>
        <Image
          resizeMode="contain"
          source={Images.plusIcon}
          style={styles.plusIcon}
        />
      </TouchableOpacity>
    );
  }
  return <View />;
};

SellButton.propTypes = {
  sellerStatus: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  sellerStatus: state.user.sellerProfile.state,
});

export default connect(mapStateToProps, null)(SellButton);
