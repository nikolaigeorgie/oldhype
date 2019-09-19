import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import { getInboundShipments } from '../../../services/shipping/inbound/actions.js';
import { getOutboundShipments } from '../../../services/shipping/outbound/actions.js';

import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import ShipmentTable from '../../../components/Tables/ShipmentTable/ShipmentTable';
import InputTextFieldDark from '../../../components/Base/InputTextFieldDark/InputTextFieldDark';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';

import './ShipmentSearch.css';

class ShipmentSearch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      activeSearch: '',
      type: this.props.type,
    };
  }

  componentDidMount() {
    if (this.props.type === 'inbound') {
      this.props.getInboundShipments();
    } else if (this.props.type === 'outbound') {
      this.props.getOutboundShipments();
    }
  }

  static getDerivedStateFromProps (nextProps, prevState) {
    if (nextProps.type !== prevState.type) {
      if (nextProps.type === 'inbound') {
        nextProps.getInboundShipments();
      } else if (nextProps.type === 'outbound') {
        nextProps.getOutboundShipments();
      }
      return { type: nextProps.type };
    }
    return null;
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
    this.setState({ activeSearch: '', search: '' });
  }

  render() {
    let resultCount = null;
    if (this.state.type === 'inbound' && this.props.inbound) {
      resultCount = this.props.inbound.length;
    } else if (this.state.type === 'outbound' && this.props.outbound) {
      resultCount = this.props.outbound.length;
    }

    return (
      <div className='ShipmentSearch'>
        <InfoCard title={`${this.state.type === 'inbound' ? 'Inbound' : 'Outbound'} Shipments`} id='sps-search'>
          <InputTextFieldDark id='sps-search-field'
            value={this.state.search}
            onChange={this.handleInputChange}
            onKeyPress={this.handleKeySubmit}
          />
          <DarkButton id='sps-search-button'
            value='Search'
            onClick={this.submitSearch}
          />
          <DarkButton id='sps-search-button'
            value='Clear'
            onClick={this.clearSearch}
          />
        </InfoCard>
        <InfoCard title={`${resultCount ? resultCount : 'Loading'} – Results`} id='sps-brand-table'>
          <ShipmentTable search={this.state.activeSearch} height={480} type={this.state.type} />
        </InfoCard>
      </div>
    );
  }
}

ShipmentSearch.propTypes = {
  getInboundShipments: PropTypes.func.isRequired,
  getOutboundShipments: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  inbound: state.shipping.inbound,
  outbound: state.shipping.outbound,
});

const mapDispatchToProps = dispatch => ({
  getInboundShipments: () => { dispatch(getInboundShipments()); },
  getOutboundShipments: () => { dispatch(getOutboundShipments()); },
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ShipmentSearch);
