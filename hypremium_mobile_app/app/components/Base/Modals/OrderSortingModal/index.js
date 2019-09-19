import React, { Component } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import styles from './styles';

class OrderSortingModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedFilter: -1,
      authenticatingSelected: false,
      inTransitSelected: false,
      completedSelected: false,
      inTransitToWarehouseSelected: false,
      prevSelected: '',
    };

    this.filterSelected = this.filterSelected.bind(this);
  }

  filterSelected(index, filterName) {
    this.setState(
      {
        selectedFilter: index,
        [this.state.prevSelected]: false,
        prevSelected: filterName,
        [filterName]: !this.state[filterName],
      },
      () => {
        this.props.closeModal(this.state.selectedFilter);
      },
    );
  }

  render() {
    return (
      <Modal
        isVisible={this.props.modalVisibility}
        animationIn="slideInUp"
        animationInTiming={400}
        style={styles.modalContainer}
        animationOut="slideOutDown"
        animationOutTiming={500}
        backdropColor="rgba(0, 0, 0, 0.5)"
        onBackdropPress={() => this.props.closeModal(this.state.selectedFilter)}
        onSwipe={() => this.props.closeModal(this.state.selectedFilter)}
        swipeDirection="down"
      >
        <View style={styles.modal}>
          <Text style={styles.headerText}>Sort by</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(0, 'authenticatingSelected')}
            >
              <Text
                style={
                  this.state.authenticatingSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                Authenticating
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(1, 'inTransitSelected')}
            >
              <Text
                style={
                  this.state.inTransitSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                In Transit
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() =>
                this.filterSelected(2, 'inTransitToWarehouseSelected')
              }
            >
              <Text
                style={
                  this.state.inTransitToWarehouseSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                In Transit To Warehouse
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(3, 'completedSelected')}
            >
              <Text
                style={
                  this.state.completedSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                Completed
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }
}

OrderSortingModal.propTypes = {
  modalVisibility: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default OrderSortingModal;
