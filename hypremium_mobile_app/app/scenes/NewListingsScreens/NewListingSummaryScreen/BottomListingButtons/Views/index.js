import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import WhiteButton from '../../../../../components/Base/Buttons/WhiteButton';
import styles from './styles';

class BottomListingButtonsView extends Component {
  render() {
    if (this.props.isOffer) {
      return (
        <View style={[styles.bottomButtonsContainer]}>
          <WhiteButton
            text="ACCEPT OFFER"
            onPress={this.props.toggleModal}
            paddingHorizontal={15}
            letterSpacing={1.5}
            isLoading={this.props.loading}
            disabled={
              !this.props.accessedFromProfile && this.props.submitDisabled
            }
          />
        </View>
      );
    }

    return (
      <View style={[styles.bottomButtonsContainer]}>
        {!this.props.accessedFromProfile && (
          <WhiteButton
            text="SAVE AS DRAFT"
            onPress={this.props.saveToDraft}
            widthPercentage="45%"
            paddingHorizontal={10}
            letterSpacing={1.5}
            isLoading={this.props.draftLoading}
          />
        )}
        <WhiteButton
          text={this.props.accessedFromProfile ? 'POST' : 'SUBMIT'}
          onPress={
            this.props.accessedFromProfile
              ? this.props.navigateToItemConfirmation
              : this.props.toggleModal
          }
          widthPercentage={!this.props.accessedFromProfile ? '45%' : '75%'}
          letterSpacing={1.5}
          paddingHorizontal={10}
          isLoading={this.props.submitLoading}
          disabled={
            !this.props.accessedFromProfile && this.props.submitDisabled
          }
        />
      </View>
    );
  }
}

BottomListingButtonsView.propTypes = {
  // button props
  toggleModal: PropTypes.func.isRequired, // toggles bottom modal
  accessedFromProfile: PropTypes.bool.isRequired, // onPress for update listing, or offer
  saveToDraft: PropTypes.func.isRequired,
  draftLoading: PropTypes.bool.isRequired,
  navigateToItemConfirmation: PropTypes.func.isRequired,
  submitLoading: PropTypes.bool.isRequired,
  submitDisabled: PropTypes.bool.isRequired,
  // offer
  isOffer: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default BottomListingButtonsView;
