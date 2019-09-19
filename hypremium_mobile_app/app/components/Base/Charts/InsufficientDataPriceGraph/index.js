import React, { Component } from 'react';
import InsufficientDataPriceGraphView from './Views';
import Fixtures from '../../../../lib/utils/Fixtures';

class InsufficientDataPriceGraph extends Component {
  constructor(props) {
    super(props);

    this.dummyData = Fixtures.getDummyPriceGraphData();
  }
  render() {
    return <InsufficientDataPriceGraphView data={this.dummyData} />;
  }
}

export default InsufficientDataPriceGraph;
