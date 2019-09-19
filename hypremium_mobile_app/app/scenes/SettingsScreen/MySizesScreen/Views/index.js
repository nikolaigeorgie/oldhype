import React, { Component } from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import SizesList from '../../../../components/Base/Lists/SizesList';
import styles from './styles';
import SettingsListHeader from '../../../../components/Base/ListItems/SettingsListHeader';
import { Scaled } from '../../../../themes';

class MySizesScreenView extends Component {
  render() {
    return (
      <View style={{ flex: 1 }}>
        <SettingsNavBar
          headerText="My Sizes"
          componentId={this.props.componentId}
          customOnPress={this.props.saveSelectedSizes}
        />
        <ScrollView contentInsetAdjustmentBehavior="never">
          <SettingsListHeader
            item={{ title: 'Changes Saved Automatically' }}
            noImage
            marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
          />
          <View style={styles.mainContainer}>
            <SizesList
              headerText="Clothing Size"
              data={this.props.clothingSizes}
              onChange={this.props.updateClothingSize}
              filterType="clothingSizes"
              mySize
              initialValue={this.props.clothingSize}
            />
            <SizesList
              headerText="Shoe Size"
              data={this.props.shoeSizes}
              onChange={this.props.updateShoeSize}
              filterType="shoeSizes"
              mySize
              initialValue={this.props.shoeSize}
            />
            <SizesList
              headerText="Pant Size"
              data={this.props.pantSizes}
              onChange={this.props.updatePantsSize}
              filterType="pantSizes"
              mySize
              initialValue={this.props.pantSize}
            />
          </View>
        </ScrollView>
      </View>
    );
  }
}

MySizesScreenView.propTypes = {
  saveSelectedSizes: PropTypes.func.isRequired,
  clothingSize: PropTypes.string.isRequired,
  shoeSize: PropTypes.string.isRequired,
  pantSize: PropTypes.string.isRequired,
  updateClothingSize: PropTypes.func.isRequired,
  updateShoeSize: PropTypes.func.isRequired,
  updatePantsSize: PropTypes.func.isRequired,
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default MySizesScreenView;
