import React, { Component } from 'react';
import { Switch, Text, View, Image, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../../themes/Images';
import styles from './styles';
import SettingsNavBar from '../../../../../components/Base/NavBars/SettingsNavBar/index';
import SpinningCircleLoader from '../../../../../components/Lottie/SpinningCircleLoader/index';

class VacationModeScreenView extends Component {
  renderLoader() {
    if (this.props.loading) {
      return (
        <View style={styles.loaderContainer}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return <View />;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Vacation Mode"
          componentId={this.props.componentId}
        />
        <View style={styles.imageContainer}>
          <Image
            source={
              this.props.isVacationMode
                ? Images.vacationModeOn
                : Images.vacationModeOff
            }
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View style={styles.blurbContainer}>
          <Text style={styles.blurbText}>
            If you’re unable to ship orders during a specific
          </Text>
          <Text style={styles.blurbText}>
            period of time, please turn on Vacation Mode. This
          </Text>
          <Text style={styles.blurbText}>
            will deactivate your listings temporarily.
          </Text>
        </View>
        <View style={styles.toggleAndLabelContainer}>
          <View style={styles.labelContainer}>
            <Text style={styles.labelText}>Vacation Mode</Text>
            <Text style={styles.labelBlurbText}>
              Your listings are currently
              {this.props.isVacationMode ? ' invisible' : ' visible'}
            </Text>
          </View>
          <View style={styles.toggleContainer}>
            <TouchableOpacity onPress={this.props.handleModal}>
              <Switch
                disabled
                value={this.props.isVacationMode}
                onValueChange={this.props.onValueChange}
              />
            </TouchableOpacity>
          </View>
        </View>
        {this.renderLoader()}
      </View>
    );
  }
}

VacationModeScreenView.propTypes = {
  isVacationMode: PropTypes.bool.isRequired,
  onValueChange: PropTypes.func.isRequired,
  handleModal: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default VacationModeScreenView;
