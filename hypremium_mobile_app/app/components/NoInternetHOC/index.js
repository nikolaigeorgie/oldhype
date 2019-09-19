import React, { Component } from 'react';
import { Navigation } from 'react-native-navigation';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';

const showNoInternet = async () => {
  await Navigation.showOverlay({
    component: {
      name: Routes.NoInternet,
    },
  });
};

function noInternetHoc(WrappedComponent) {
  return class extends Component {
    constructor(props) {
      super(props);
      this.state = {
        isConnected: props.isConnected,
      };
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

    componentDidUpdate() {
      if (!this.props.isConnected) {
        showNoInternet();
      }
    }

    render() {
      return <WrappedComponent {...this.props} />;
    }
  };
}

export default noInternetHoc;
