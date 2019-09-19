import React, { PureComponent } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import BottomPromptModal from '../../../Modals/BottomPromptModal';

class OffersForProductListView extends PureComponent {
  render() {
    return (
      <View>
        <FlatList
          data={this.props.data}
          renderItem={this.props.renderItem}
          keyExtractor={this.props.keyExtractor}
          contentContainerStyle={styles.flatList}
          contentInsetAdjustmentBehavior="never"
          ListFooterComponent={this.props.renderFooter}
        />
        <BottomPromptModal
          bottomModalIsVisible={this.props.bottomModalIsVisible}
          closeModal={this.props.closeModal}
          onPressButton={this.props.onPressModalButton}
          isLoading={this.props.modalIsLoading}
          confirmationView={this.props.modalIsConfirmationView}
          chargeAmount={this.props.item.charge_amount}
          modalSucceededOperation={this.props.modalSucceededOperation}
          modalFailedOperation={this.props.modalFailedOperation}
          item={this.props.item}
          operationText="Offer"
          priceAmount={this.props.item.charge_amount / 100}
          totalAmount={this.props.totalAmount}
          feesAmount={this.props.feesAmount}
          acceptBlurb="You are confirming you have the item on hand, and are ready to ship within 48 hours. Otherwise, a 15% fee will be applied."
          rejectBlurb="Are you sure you want to reject this offer?"
        />
      </View>
    );
  }
}

OffersForProductListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      accepted: PropTypes.bool.isRequired,
      charge_amount: PropTypes.number.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  renderItem: PropTypes.func.isRequired,
  renderFooter: PropTypes.func.isRequired,
  keyExtractor: PropTypes.func.isRequired,
  bottomModalIsVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onPressModalButton: PropTypes.func.isRequired,
  modalIsLoading: PropTypes.bool.isRequired,
  modalIsConfirmationView: PropTypes.bool.isRequired,
  modalSucceededOperation: PropTypes.bool.isRequired,
  modalFailedOperation: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
  }).isRequired,
  totalAmount: PropTypes.string.isRequired,
  feesAmount: PropTypes.string.isRequired,
};

export default OffersForProductListView;
