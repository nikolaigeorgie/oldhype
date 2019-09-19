import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import connect from 'react-redux/es/connect/connect';
import SellerTierProgressView from './Views';
import {
  getPointsAfterTiers,
  getPointsToNextTier,
} from '../../../../lib/utils/SellerUtils';

class SellerTierProgress extends PureComponent {
  render() {
    const { sellerPoints } = this.props;
    const pointsAfterTiers = getPointsAfterTiers(sellerPoints);
    const pointsForNextTier = getPointsToNextTier(sellerPoints);
    let salesTillNextTier = (pointsForNextTier - pointsAfterTiers) / 2;
    let percentageFilled = pointsAfterTiers / pointsForNextTier;

    if (percentageFilled < 0) {
      percentageFilled = 0;
    }

    if (salesTillNextTier < 0) {
      salesTillNextTier = 0;
    }

    return (
      <SellerTierProgressView
        pointsToReach={pointsAfterTiers}
        pointsForNextTier={pointsForNextTier}
        salesToReach={salesTillNextTier}
        progressPercent={percentageFilled}
        sellerPoints={sellerPoints}
        openInfoModal={this.props.openInfoModal}
      />
    );
  }
}

SellerTierProgress.propTypes = {
  sellerPoints: PropTypes.number.isRequired,
  openInfoModal: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  sellerPoints: state.user.sellerProfile.points,
});

export default connect(
  mapStateToProps,
  null,
)(SellerTierProgress);
