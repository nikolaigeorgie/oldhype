import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';
import HorizontalProgressBar from '../../../../../components/Base/HorizontalProgressBar';
import { returnsTierImage } from '../../../../../lib/utils/SellerUtils';

class SellerTierProgressView extends Component {
  constructor(props) {
    super(props);

    this.handlePointsTillNextTierText = this.handlePointsTillNextTierText.bind(
      this,
    );
  }

  handlePointsTillNextTierText() {
    if (this.props.salesToReach > 0) {
      return `${this.props.salesToReach} Sale${
        this.props.salesToReach > 1 ? 's' : ''
      } Needed`;
    }

    return 'Max Tier Reached';
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.firstHorizontalContainer}>
          <View style={styles.blurbAndImage}>
            <Text style={styles.containerBlurbText}>Seller Tier</Text>
            <Image
              source={returnsTierImage(this.props.sellerPoints)}
              style={styles.tierImage}
              resizeMode="contain"
            />
          </View>
          <TouchableOpacity
            style={styles.infoButtonContainer}
            onPress={this.props.openInfoModal}
          >
            <Image
              source={Images.infoOutlineIcon}
              style={styles.infoImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.progressBar}>
          <HorizontalProgressBar
            progressPercent={this.props.progressPercent}
            height="20%"
          />
        </View>
        <View style={styles.bottomBlurbs}>
          <Text style={styles.pointText}>
            {this.props.pointsToReach}/{this.props.pointsForNextTier} Points
          </Text>
          <Text style={styles.pointText}>
            {this.handlePointsTillNextTierText()}
          </Text>
        </View>
      </View>
    );
  }
}

SellerTierProgressView.propTypes = {
  sellerPoints: PropTypes.number.isRequired,
  pointsForNextTier: PropTypes.number.isRequired,
  pointsToReach: PropTypes.number.isRequired,
  salesToReach: PropTypes.number.isRequired,
  progressPercent: PropTypes.number.isRequired,
  openInfoModal: PropTypes.func.isRequired,
};

export default SellerTierProgressView;
