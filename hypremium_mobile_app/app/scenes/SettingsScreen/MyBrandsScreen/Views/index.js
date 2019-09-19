import React, { Component } from 'react';
import { ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import SettingsListHeader from '../../../../components/Base/ListItems/SettingsListHeader';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import BrandsList from '../../../../components/Base/Lists/BrandsList';
import { Scaled } from '../../../../themes';
import styles from './styles';

class MyBrandsScreenView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="My Brands"
          customOnPress={this.props.saveSelectedBrands}
          componentId={this.props.componentId}
        />
        <ScrollView contentInsetAdjustmentBehavior="never">
          <SettingsListHeader
            item={{ title: this.props.headerText }}
            noImage
            marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
          />
          <BrandsList
            data={this.props.brands}
            onChange={this.props.onSelect}
            scrollEnabled={false}
            isWhite
          />
        </ScrollView>
      </View>
    );
  }
}

MyBrandsScreenView.propTypes = {
  headerText: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      isSelected: PropTypes.bool.isRequired,
      imageUrl: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  saveSelectedBrands: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default MyBrandsScreenView;
