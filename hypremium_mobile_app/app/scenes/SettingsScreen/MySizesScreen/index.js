import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { updateUserSizes } from '../../../redux/User/Data/actions';
import { refreshUserInfo } from '../../../lib/AmplifyUtils';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';
import MySizesScreenView from './Views';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';

class MySizesScreen extends Component {
  constructor(props) {
    super(props);
    const { clothingSize, pantSize, shoeSize } = props;

    this.state = {
      clothingSize,
      pantSize,
      shoeSize,
      sizeSelected: false,
    };

    this.updateClothingSize = this.updateClothingSize.bind(this);
    this.updateShoeSize = this.updateShoeSize.bind(this);
    this.updatePantsSize = this.updatePantsSize.bind(this);
    this.saveSelectedSizes = this.saveSelectedSizes.bind(this);
  }

  componentWillMount() {
    this.generateSizesAndSelection();
  }

  updateShoeSize(item) {
    triggerHapticFeedback();
    this.setState({ shoeSize: item, sizeSelected: true });
    this.generateSizesAndSelection();
  }

  updateClothingSize(item) {
    triggerHapticFeedback();
    this.setState({ clothingSize: item, sizeSelected: true });
    this.generateSizesAndSelection();
  }

  updatePantsSize(item) {
    triggerHapticFeedback();
    this.setState({ pantSize: item, sizeSelected: true });
    this.generateSizesAndSelection();
  }

  async saveSelectedSizes() {
    if (this.state.sizeSelected) {
      const { dispatch, uuid } = this.props;
      const { clothingSize, pantSize, shoeSize } = this.state;
      try {
        await dispatch(
          updateUserSizes(uuid, {
            clothing_size: clothingSize,
            pant_size: pantSize,
            shoe_size: shoeSize,
          }),
        );
        await dispatch(refreshUserInfo());
      } catch (err) {
        dispatch(reportError(err));
      }
    }
  }

  generateSizesAndSelection() {
    const allShoeSizes = this.props.shoeSizes.map(shoeObject => ({
      size: shoeObject.size.toUpperCase(),
      isSelected: false,
    }));
    const allPantSizes = this.props.pantSizes.map(pantObject => ({
      size: pantObject.size.toUpperCase(),
      isSelected: false,
    }));
    const allClothingSizes = this.props.clothingSizes.map(clothingObject => ({
      size: clothingObject.size.toUpperCase(),
      isSelected: false,
    }));

    this.allShoeSizes = allShoeSizes;
    this.allPantSizes = allPantSizes;
    this.allClothingSizes = allClothingSizes;
  }

  render() {
    return (
      <MySizesScreenView
        clothingSize={this.state.clothingSize}
        pantSize={this.state.pantSize}
        shoeSize={this.state.shoeSize}
        pantSizes={this.allPantSizes}
        clothingSizes={this.allClothingSizes}
        shoeSizes={this.allShoeSizes}
        updatePantsSize={this.updatePantsSize}
        updateShoeSize={this.updateShoeSize}
        componentId={this.props.componentId}
        updateClothingSize={this.updateClothingSize}
        saveSelectedSizes={this.saveSelectedSizes}
      />
    );
  }
}

MySizesScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  clothingSize: PropTypes.string.isRequired,
  shoeSize: PropTypes.string.isRequired,
  pantSize: PropTypes.string.isRequired,
  clothingSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  pantSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  shoeSizes: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string,
      id: PropTypes.string,
    }).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  shoeSize: state.user.data.shoeSize,
  pantSize: state.user.data.pantSize,
  clothingSize: state.user.data.clothingSize,
  shoeSizes: state.static.snippets.sizes.Sneakers,
  clothingSizes: state.static.snippets.sizes['T-Shirts'],
  pantSizes: state.static.snippets.sizes.Pants,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(MySizesScreen);
