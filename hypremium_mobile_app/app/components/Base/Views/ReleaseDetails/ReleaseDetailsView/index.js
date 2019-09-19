import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import styles from './styles';
import OvalButton from '../../../Buttons/OvalButton';
import ReleaseCountDown from '../../ReleaseCountDown';
import GetNotifiedModal from '../../../Modals/GetNotifiedModal';

class ReleaseDetailsView extends PureComponent {
  render() {
    const { item } = this.props;
    const id = item.product !== null ? item.product.id : 0;

    return (
      <View style={styles.container}>
        <Text style={styles.name} numberOfLines={2} adjustsFontSizeToFit>
          {this.props.item.title.toUpperCase()}
        </Text>
        <View style={styles.footerDetails}>
          <ReleaseCountDown endTime={this.props.timeTillRelease} />
          <OvalButton
            onPress={this.props.toggleGetNotifiedModal}
            text="REMIND ME"
          />
        </View>
        <GetNotifiedModal
          closeModal={this.props.toggleGetNotifiedModal}
          data={this.props.sizes}
          productId={id}
          isVisible={this.props.getNotifiedIsVisible}
        />
      </View>
    );
  }
}

ReleaseDetailsView.propTypes = {
  item: PropTypes.shape({
    images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    release_date: PropTypes.string.isRequired,
    product: PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  }).isRequired,
  timeTillRelease: PropTypes.string.isRequired,
  sizes: PropTypes.arrayOf(
    PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    ),
  ).isRequired,
  getNotifiedIsVisible: PropTypes.bool.isRequired,
  toggleGetNotifiedModal: PropTypes.func.isRequired,
};

export default ReleaseDetailsView;
