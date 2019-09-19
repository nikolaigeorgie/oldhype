import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ShowAllScenes from '../index';
import BestDealsList from '../../../components/Base/Lists/BestDealsList';
import Scaled from '../../../themes/Scaled';

class ShowAllBestDeals extends PureComponent {
  render() {
    return (
      <ShowAllScenes
        headerText={this.props.headerText}
        componentId={this.props.componentId}
        totalAddedProducts={this.props.dataCount}
        filtersHidden
      >
        <BestDealsList
          isShowAll
          isHorizontal={false}
          marginTop={Scaled.screen.height * 0.25}
        />
      </ShowAllScenes>
    );
  }
}

ShowAllBestDeals.propTypes = {
  componentId: PropTypes.string.isRequired,
  headerText: PropTypes.string.isRequired,
  dataCount: PropTypes.number.isRequired,
};

export default ShowAllBestDeals;
