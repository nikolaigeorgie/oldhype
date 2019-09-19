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
          ListFooterComponent={this.props.renderFooter}
        />
        <BottomPromptModal
          bottomModalIsVisible={this.props.bottomModalIsVisible}
          closeModal={this.props.closeModal}
          onPressButton={this.props.onPressModalButton}
          isLoading={this.props.modalIsLoading}
          confirmationView={this.props.modalIsConfirmationView}
          modalSucceededOperation={this.props.modalSucceededOperation}
          item={this.props.item}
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
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
  }).isRequired,
};

export default OffersForProductListView;
