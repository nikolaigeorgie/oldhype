import React, { Component } from 'react';
import { Navigation } from 'react-native-navigation';
import { withNetworkConnectivity } from 'react-native-offline';
import { Provider } from 'react-redux';
import { pagesMap } from './pagesMap';
import Routes from './RouteActions/Routes';
import configureStore from '../../redux/store';
import { Colors } from '../../themes';

export const store = configureStore();

export function makeContainer(containerToWrap) {
  const WrappedContainer = withNetworkConnectivity({
    withRedux: true,
  })(containerToWrap);
  return class extends Component {
    render() {
      return <WrappedContainer {...this.props} />;
    }
  };
}

export function registerScreen(pageMapItem) {
  Navigation.registerComponentWithRedux(
    pageMapItem.id,
    () => makeContainer(pageMapItem.component),
    Provider,
    store,
  );
}

export function registerScreens() {
  pagesMap.map(pageItem => registerScreen(pageItem));
}

export function startApp() {
  registerScreens(store, Provider);
  Navigation.events().registerAppLaunchedListener(() => {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.charcoal,
      },
    });
    Navigation.setRoot({
      root: {
        stack: {
          id: Routes.LandingLoader,
          children: [
            {
              component: {
                name: Routes.LandingLoader,
              },
            },
          ],
        },
      },
    });
  });
}

// TODO Determine if necessary
// export function registerScreenVisibilityListener() {
//   new ScreenVisibilityListener({
//     willAppear: ({ screen }) => console.log(`Displaying screen ${screen}`),
//     didAppear: ({ screen, startTime, endTime, commandType }) =>
//       console.log(
//         'screenVisibility',
//         `Screen ${screen} displayed in ${endTime -
//           startTime} millis [${commandType}]`,
//       ),
//     willDisappear: ({ screen }) =>
//       console.log(`Screen will disappear ${screen}`),
//     didDisappear: ({ screen }) => console.log(`Screen disappeared ${screen}`),
//   }).register();
// }
