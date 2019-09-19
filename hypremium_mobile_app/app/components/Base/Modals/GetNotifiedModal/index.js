import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import GetNotifiedModalView from './Views';
import { notifyWhenAvailable } from '../../../../redux/Inventory/Products/actions';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';

const ANIMATION_RESET_DELAY = 100;
const STATUS_MODAL_DELAY = 4200;

class GetNotifiedModal extends PureComponent {
  constructor(props) {
    super(props);

    const sizes = [];
    this.props.data.forEach(item => {
      sizes.push({
        size: item.size.toUpperCase(),
        isSelected: false,
      });
    });

    this.state = {
      statusZIndex: 0,
      selectedSizes: [],
      sizes,
      isSuccess: false,
    };
    this.promptOpacity = new Animated.Value(1);
    this.errorOpacity = new Animated.Value(0);
    this.successOpacity = new Animated.Value(0);
    this.updateSize = this.updateSize.bind(this);
    this.resetModal = this.resetModal.bind(this);
    this.resetAnimatedValues = this.resetAnimatedValues.bind(this);
    this.confirmNotifications = this.confirmNotifications.bind(this);
  }

  async updateSize(selectedSize, index) {
    if (this.state.selectedSizes.includes(selectedSize)) {
      const filteredSizes = this.state.selectedSizes.filter(
        size => size !== selectedSize,
      );
      await this.setState({ selectedSizes: filteredSizes });
    } else {
      await this.setState({
        selectedSizes: [...this.state.selectedSizes, selectedSize],
      });
    }
    const updatedSize = this.state.sizes.slice();
    updatedSize[index].isSelected = !updatedSize[index].isSelected;
    await this.setState({
      sizes: updatedSize,
    });
  }

  async confirmNotifications() {
    const { dispatch, uuid, productId } = this.props;
    const body = { user_id: uuid, sizes: this.state.selectedSizes };
    await this.setState({ loading: true });
    try {
      await dispatch(notifyWhenAvailable(body, productId));
      const isSuccess = true;
      this.animateContent(this.successOpacity, isSuccess);
    } catch (err) {
      // TODO add proper check for if user already favorited item;
      // this.animateContent(this.errorOpacity);
      const isSuccess = true;
      this.animateContent(this.successOpacity, isSuccess);
    }

    triggerMediumHapticFeedback();
    this.setState({ statusZIndex: 2 });
    setTimeout(this.resetModal, STATUS_MODAL_DELAY);
  }

  resetModal() {
    this.props.closeModal();
    setTimeout(this.resetAnimatedValues, ANIMATION_RESET_DELAY);
  }

  resetAnimatedValues() {
    this.promptOpacity.setValue(1);
    this.successOpacity.setValue(0);
    this.errorOpacity.setValue(0);
    this.setState({ statusZIndex: 0 });
  }

  animateContent(statusOpacity, isSuccess) {
    Animated.sequence([
      Animated.timing(this.promptOpacity, {
        toValue: 0,
      }),
      Animated.timing(statusOpacity, {
        toValue: 1,
      }),
    ]).start(() => this.setState({ isSuccess }));
  }

  render() {
    return (
      <GetNotifiedModalView
        resetModal={this.resetModal}
        isVisible={this.props.isVisible}
        data={this.state.sizes}
        loading={this.state.loading}
        updateSize={this.updateSize}
        statusZIndex={this.state.statusZIndex}
        isSuccess={this.state.isSuccess}
        promptOpacity={this.promptOpacity}
        errorOpacity={this.errorOpacity}
        successOpacity={this.successOpacity}
        confirmNotifications={this.confirmNotifications}
        isDisabled={this.state.selectedSizes.length === 0}
      />
    );
  }
}

GetNotifiedModal.propTypes = {
  closeModal: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
    }),
  ),
  productId: PropTypes.number.isRequired,
  uuid: PropTypes.string.isRequired,
};

GetNotifiedModal.defaultProps = {
  data: [],
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(GetNotifiedModal);
