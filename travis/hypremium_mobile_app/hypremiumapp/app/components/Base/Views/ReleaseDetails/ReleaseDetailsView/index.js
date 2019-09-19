import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import styles from './styles';
import OvalButton from '../../../Buttons/OvalButton';
import ReleaseCountDown from '../../ReleaseCountDown';

class ReleaseDetailsView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.name}>{this.props.item.title.toUpperCase()}</Text>
        <View style={styles.footerDetails}>
          <ReleaseCountDown endTime={this.props.timeTillRelease} />
          <OvalButton onPress={() => {}} text="REMIND ME" />
        </View>
      </View>
    );
  }
}

ReleaseDetailsView.propTypes = {
  item: PropTypes.shape({
    images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    release_date: PropTypes.string.isRequired,
  }).isRequired,
  timeTillRelease: PropTypes.string.isRequired,
};

export default ReleaseDetailsView;
