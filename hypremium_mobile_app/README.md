# Hypremium.

React Native mobile application for Hypremium.

## Setup

To get rolling, clone the repo, run `yarn install` and then either `react-native run-ios` or `react-native run-android`. Both require a valid React Native CLI install with
the proper setup for each environment.

To run tests via Jest, run `yarn test` in the project directory.

To validate code style, run `yarn lint` in the project directory. JavaScript within the app/ folder is compared against AirBnB's JavaScript code style.

## Test Flight Release

Hypremium uses Fastlane to manage app certificates and signing, as well as releasing to Test Flight and the App Store. After pulling the repo down, follow these steps to configure your machine for builds:

1.  Change to the `ios` directory in the repo
2.  Run `bundle install` to install the fastlane gem and its dependencies
3.  Run `fastlane match development --readonly` to retrieve the development certificates and provisioning profiles.
4.  Run `fastlane match appstore --readonly` to retrieve the release certificates and provisioning profiles.

When it comes time to do a build for TestFlight, change to the `ios` directory, make sure your git status is clean, and then run `fastlane beta`. This validates certificates, builds and signs the app, and delivers it up to iTunes Connect. The first time it is run, you'll need to enter the Apple ID credentials from 1Password as well.

## Structure:

All of the main application logic is stored within the `app` folder. That folder is as follows:

- components: Holds small, reusable components without any knowledge of the redux store. State is passed in through props.
- config: Global constants, API configuration, etc.
- containers: Larger components that make up screens and containers. Composed of smaller components
- images: Image assets, mainly PNG files at 3x
- lib: Utility classes and functions not connected to a specific components. Contains the API communication logic.
- navigation: Components to manage the navigation bar and left drawer.
- themes: Constants for global styles, fonts, colors, metrics, and images.

### Components:

Components are set up as folders. This keeps all associated actions, reducers, and styles within the same context as the component. They generally follow this pattern:

- index.js: Holds the class for the React component
- actions.js: Holds all action string constants and action creators associated with the component
- reducers.js: Holds the reducer(s) associated with the component
- styles.js: Holds styles for the component.
- styles.base.js: Holds styles for the component if there are various reusable views.

### Entry Point:

Both the iOS and Android entry point files call to the `App` component in `app/containers/App.js`. This component creates the Redux store
and wraps a provider for that store around the `RootContainer`. This component, in `app/containers/RootContainer/*` is the primary app component
which pulls together the status bar and navigation router pieces. The navigation router then passes control to the initial scene.

## Dependencies

Hypremium uses the following libraries:

- React Native 0.43.1
- React Native Drawer: Left side menu
- React Native Router Flux: Navigation coupled with redux
- Redux & React-Redux: State management
- Redux Persist: Store state in local storage
- Redux Reset: Clean app state on logout, etc.
- Redux Thunk: Middleware for async operations
- React Native Image Picker: To access the user's camera / photo library

Additionally, it uses the following development libraries:

- ESLint for validating code style
- Jest for snapshot testing
