import React, { PureComponent } from 'react';
import { Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import BlurredProductLightBox from '../../LightBoxes/LightBoxCards/BlurredProductLightBox/index';

class BlurredCard extends PureComponent {
  render() {
    const { marginLeft, marginRight, marginBottom, marginTop } = this.props;
    return (
      <BlurredProductLightBox
        product={this.props.item}
        style={[
          styles.card,
          {
            marginTop,
            marginLeft,
            marginRight,
            marginBottom,
          },
        ]}
      >
        {this.props.item.sold_out && (
          <Text style={styles.soldOutText}>SOLD OUT</Text>
        )}
      </BlurredProductLightBox>
    );
  }
}

BlurredCard.propTypes = {
  marginLeft: PropTypes.number.isRequired,
  marginRight: PropTypes.number.isRequired,
  marginBottom: PropTypes.number.isRequired,
  marginTop: PropTypes.number.isRequired,
  item: PropTypes.shape({
    sold_out: PropTypes.bool.isRequired,
  }).isRequired,
};

export default BlurredCard;
