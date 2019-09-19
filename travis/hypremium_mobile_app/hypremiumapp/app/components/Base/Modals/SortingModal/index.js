import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import styles from './styles';

class SortingModal extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      selectedFilter: 0,
      mostPopularSelected: false,
      newestSelected: false,
      lowestPriceSelected: false,
      highestPriceSelected: false,
      prevSelected: '',
    };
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
              onPress={() => this.filterSelected(0, 'mostPopularSelected')}
            >
              <Text
                style={
                  this.state.mostPopularSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                Popular
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(1, 'newestSelected')}
            >
              <Text
                style={
                  this.state.newestSelected ? styles.textSelected : styles.text
                }
              >
                New
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(2, 'lowestPriceSelected')}
            >
              <Text
                style={
                  this.state.lowestPriceSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                Lowest Price
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={() => this.filterSelected(3, 'highestPriceSelected')}
            >
              <Text
                style={
                  this.state.highestPriceSelected
                    ? styles.textSelected
                    : styles.text
                }
              >
                Highest Price
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }
}

SortingModal.propTypes = {
  modalVisibility: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default SortingModal;
