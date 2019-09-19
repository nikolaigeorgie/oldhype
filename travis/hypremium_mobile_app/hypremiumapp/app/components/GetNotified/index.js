import React, { PureComponent } from 'react';
import { View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { notifyWhenAvailable } from '../../redux/Inventory/Products/actions';
import GetNotifiedPrompt from './Views/GetNotifiedPrompt';
import GetNotifiedSuccess from './Views/GetNotifiedSuccess';
import styles from './styles';
import GetNotifiedError from './Views/GetNotifiedError';

class GetNotified extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };

    this.promptOpacity = new Animated.Value(1);
    this.successOpacity = new Animated.Value(0);
    this.errorOpacity = new Animated.Value(0);

    this.confirmPressed = this.confirmPressed.bind(this);
  }

  async confirmPressed() {
    const { dispatch, uuid, productId } = this.props;
    const { selectedSize } = this.props;
    this.setState({ loading: true });
    const body = { user_id: uuid, size: selectedSize };
    try {
      await dispatch(notifyWhenAvailable(body, productId));
      this.animateContent(this.successOpacity);
    } catch (err) {
      this.animateContent(this.errorOpacity);
    }
    this.setState({ loading: false });
  }

  animateContent(statusOpacity) {
    Animated.parallel([
      Animated.timing(this.promptOpacity, {
        toValue: 0,
      }),
      Animated.timing(statusOpacity, {
        toValue: 1,
      }),
    ]).start();
  }

  render() {
    return (
      <View style={styles.container}>
        <GetNotifiedPrompt
          confirmPressed={this.confirmPressed}
          offerPressed={this.props.offerPressed}
          loading={this.state.loading}
          closeModal={this.props.closeModal}
          opacity={this.promptOpacity}
        />
        <GetNotifiedSuccess
          closeModal={this.props.closeModal}
          opacity={this.successOpacity}
        />
        <GetNotifiedError
          closeModal={this.props.closeModal}
          opacity={this.errorOpacity}
        />
      </View>
    );
  }
}

GetNotified.propTypes = {
  selectedSize: PropTypes.string.isRequired,
  productId: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  offerPressed: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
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
)(GetNotified);
