import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import { entityDDMenu } from '../../../../lib/EntityParsers.js';

import InfoCardModal from '../../../../components/Base/InfoCardModal/InfoCardModal';
import InputTextFieldDark from '../../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../../components/Base/DarkButton/DarkButton';
import DDMenu from '../../../../components/Base/DDMenu/DDMenu';

import './PPEditModal.css';

class PPEditModal extends Component {
  render() {
    return (
      <InfoCardModal
        title='Edit Product'
        isOpen={this.props.isOpen}
        onRequestClose={this.props.onRequestClose}
      >
        <div>
          <InputTextFieldDark
            id='ppm-product-name'
            label='Product Name'
            value={this.props.name}
            onChange={this.props.onChange('name')}
          />
          <InputTextFieldDark
            id='ppm-sku'
            label='SKU'
            value={this.props.sku}
            onChange={this.props.onChange('sku')}
          />
        </div>


        <div id='ppm-category-container'>
          <DDMenu
            id='ppm-ddmenu'
            label='Brand'
            value={this.props.brand_id}
            onChange={this.props.onChange('brand_id')}
            options={entityDDMenu(this.props.brands)}
          />
          <DDMenu
            id='ppm-ddmenu'
            label='Category'
            value={this.props.category_id}
            onChange={this.props.onChange('category_id')}
            options={entityDDMenu(this.props.categories)}
          />
          <DDMenu
            id='ppm-ddmenu'
            label='Subcategory'
            onChange={this.props.onChange('subcategory_id')}
            value={this.props.subcategory_id}
            options={entityDDMenu(this.props.subcategories.filter(s => s.category_id === this.props.category_id))}
          />
          <InputTextFieldDark
            id='ppm-color'
            label='Color'
            value={this.props.color}
            onChange={this.props.onChange('color')}
          />
        </div>

        <div id='ppm-button-container'>
          <DarkButton id='ppm-cancel-button' value='Cancel' onClick={this.props.onRequestClose}/>
          <DarkButton id='ppm-save-button' value='Save' onClick={this.props.save}/>
        </div>
      </InfoCardModal>
    );
  }
}

PPEditModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onRequestClose: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  sku: PropTypes.string.isRequired,
  category_id: PropTypes.number.isRequired,
  subcategory_id: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired,
  save: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  categories: state.inventory.categories,
  subcategories: state.inventory.subcategories,
  brands: state.inventory.brands,
});

export default connect(
  mapStateToProps,
  undefined,
)(PPEditModal);
