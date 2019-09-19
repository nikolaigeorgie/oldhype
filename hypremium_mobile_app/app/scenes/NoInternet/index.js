import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import NoInternetView from './Views';
import internetChecker from '../../redux/NoInternet/actions';
import { toggleInternetListener } from '../../redux/InternetListener/actions';

class NoInternet extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isConnected: props.isConnected,
    };
    this.registerFadeViewRef = this.registerFadeViewRef.bind(this);
    this.retryConnection = this.retryConnection.bind(this);
    this.pop = this.pop.bind(this);
  }

  static getDerivedStateFromProps(props, state) {
    const { isConnected: wasConnected } = state;
    const { isConnected } = props;
    if (wasConnected !== isConnected) {
      return {
        isConnected,
      };
    }
    return null;
  }

  componentDidMount() {
    this.fadeView.fadeIn();
    const { checkNetwork, triggeredListener, triggerListener } = this.props;
    if (triggeredListener) return;
    checkNetwork();
    triggerListener();
  }

  async componentDidUpdate() {
    const { isConnected } = this.state;
    if (isConnected) {
      await this.pop();
    }
  }

  registerFadeViewRef(ref) {
    this.fadeView = ref;
  }

  async pop() {
    await Navigation.dismissOverlay(this.props.componentId);
  }

  async retryConnection() {
    await this.fadeView.fadeOut();
  }

  render() {
    return <NoInternetView fadeViewRef={this.registerFadeViewRef} />;
  }
}

NoInternet.propTypes = {
  checkNetwork: PropTypes.func.isRequired,
  isConnected: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  triggeredListener: PropTypes.bool.isRequired,
  triggerListener: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  isConnected: state.network.isConnected,
  triggeredListener: state.networkListener.triggeredListener,
});

const mapDispatchToProps = dispatch => ({
  checkNetwork: () => internetChecker(dispatch),
  triggerListener: () => dispatch(toggleInternetListener()),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NoInternet);
