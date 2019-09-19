import React from 'react';
import PropTypes from 'prop-types';
import { Picker, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import BottomPanel from '../BottomPanel/index';

export default class ModalPicker extends React.Component {
  constructor(props) {
    super(props);

    const abbrev = props.fixtures;

    let items;

    if (props.sizes) {
      items = abbrev.map(item => (
        <Picker.Item key={item.id} label={item.size} value={item.size} />
      ));
    } else if (props.isProductCreation) {
      items = abbrev.map(item => (
        <Picker.Item key={item.id} label={item.name} value={item.name} />
      ));
    } else {
      items = abbrev.map(item => (
        <Picker.Item key={item.id} label={item.label} value={item.value} />
      ));
    }

    this.state = {
      items,
    };
  }

  render() {
    return (
      <BottomPanel
        modalVisibility={this.props.showPicker}
        modalHeight="35%"
        closeModal={this.props.onBackDropPress}
        backgroundColor="#F8F8F8"
      >
        <View style={styles.container}>
          <View style={styles.closeButtonContainer}>
            <TouchableOpacity
              onPress={this.props.onClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>
                {this.props.submitButtonText}
              </Text>
            </TouchableOpacity>
          </View>
          <Picker
            selectedValue={this.props.selectedValue}
            onValueChange={this.props.onValueChange}
          >
            {this.state.items}
          </Picker>
        </View>
      </BottomPanel>
    );
  }
}

ModalPicker.propTypes = {
  selectedValue: PropTypes.string,
  onValueChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  showPicker: PropTypes.bool,
  fixtures: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
  submitButtonText: PropTypes.string,
  sizes: PropTypes.bool,
  isProductCreation: PropTypes.bool,
  onBackDropPress: PropTypes.func,
};

ModalPicker.defaultProps = {
  selectedValue: '',
  showPicker: false,
  sizes: false,
  isProductCreation: false,
  onBackDropPress: () => {},
  submitButtonText: 'Select',
};
