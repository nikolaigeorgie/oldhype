import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import { getBrands } from '../../../services/inventory/brands/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import BrandTable from '../../../components/Tables/BrandTable/BrandTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';

import './BrandSearch.css';

class BrandSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      activeSearch: '',
    };
  }

  componentDidMount() {
    this.props.getBrands();
  }

  handleInputChange = (e) => {
    this.setState({ search: e.target.value });
  }

  handleKeySubmit = (event) => {
    if (event.key === 'Enter') {
      this.submitSearch();
    }
  }

  submitSearch = () => {
    this.setState({ activeSearch: this.state.search });
  }

  clearSearch = () => {
    this.setState({ activeSearch: '' });
  }

  render() {
    return (
      <div className='BrandSearch'>
        <InfoCard title='Brands' id='bs-search'>
          <InputTextFieldDark id='bs-search-field'
            value={this.state.search}
            onChange={this.handleInputChange}
            onKeyPress={this.handleKeySubmit}
          />
          <DarkButton id='bs-search-button'
            value='Search'
            onClick={this.submitSearch}
          />
          <DarkButton id='bs-search-button'
            value='Clear'
            onClick={this.clearSearch}
          />
        </InfoCard>
        <InfoCard title='Results' id='bs-brand-table'>
          <BrandTable search={this.state.activeSearch} height={480}/>
        </InfoCard>
      </div>
    );
  }
}

BrandSearch.propTypes = {
  getBrands: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  brands: state.inventory.brands,
});

const mapDispatchToProps = dispatch => ({
  getBrands: () => { dispatch(getBrands()); },
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BrandSearch);
