import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { refreshUserInfo } from '../../../lib/AmplifyUtils';
import { updateUserBrands } from '../../../redux/User/Data/actions';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import MyBrandsScreenView from './Views';

class MyBrandsScreen extends Component {
  constructor(props) {
    super(props);
    const brands = [];
    const { savedBrands } = props;

    if (props.brands) {
      props.brands.forEach(brand => {
        const isSelected = savedBrands ? savedBrands.includes(brand.id) : false;
        const brandInfo = {
          id: brand.id,
          isSelected,
          imageUrl: brand.logo_circle,
        };
        brands.push(brandInfo);
      });
    }

    this.state = { brands, brandsChanged: false };

    this.onSelect = this.onSelect.bind(this);
    this.saveSelectedBrands = this.saveSelectedBrands.bind(this);
    this.renderSelectedOutOfText = this.renderSelectedOutOfText.bind(this);
  }

  onSelect(index) {
    const updateBrands = this.state.brands.slice();
    updateBrands[index].isSelected = !updateBrands[index].isSelected;
    this.setState({ brands: updateBrands, brandsChanged: true });
  }

  async saveSelectedBrands() {
    if (this.state.brandsChanged) {
      const { dispatch, uuid } = this.props;
      const selectedBrands = this.state.brands
        .filter(item => item.isSelected === true)
        .map(item => item.id);
      try {
        await dispatch(updateUserBrands(uuid, selectedBrands));
        await dispatch(refreshUserInfo());
      } catch (err) {
        reportError(err);
      }
    }
  }

  renderSelectedOutOfText() {
    const selectedBrands = this.state.brands
      .filter(item => item.isSelected === true)
      .map(item => item.id);
    return `${selectedBrands.length}/${this.state.brands.length} Selected`;
  }

  render() {
    return (
      <MyBrandsScreenView
        headerText={this.renderSelectedOutOfText()}
        onSelect={this.onSelect}
        componentId={this.props.componentId}
        brands={this.state.brands}
        saveSelectedBrands={this.saveSelectedBrands}
      />
    );
  }
}

MyBrandsScreen.propTypes = {
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      logo: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  savedBrands: PropTypes.arrayOf(PropTypes.number).isRequired,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
  savedBrands: state.user.data.brandIds,
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(MyBrandsScreen);
