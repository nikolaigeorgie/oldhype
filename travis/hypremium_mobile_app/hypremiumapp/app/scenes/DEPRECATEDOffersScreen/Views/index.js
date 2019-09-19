import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { Scaled, Images } from '../../../themes';
import styles from './styles';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import OffersList from '../../../components/Base/Lists/DEPRECATEDOffersList';

class OffersScreenView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsCustomNavBar
          title="Offers"
          top={0}
          marginTop={Scaled.navBarOffset}
          isWhite={false}
          onPressLeft={this.props.onPressBack}
          leftImage={Images.backArrowIcon}
        />
        <OffersList />
      </View>
    );
  }
}

OffersScreenView.propTypes = {
  onPressBack: PropTypes.func.isRequired,
};

export default OffersScreenView;
