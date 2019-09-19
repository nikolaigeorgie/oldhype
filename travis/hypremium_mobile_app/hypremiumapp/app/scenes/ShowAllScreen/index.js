import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { Scaled } from '../../themes';
import ShowAllScreenView from './Views';

const MIN_INPUT = 0;
const MAX_INPUT = Scaled.screen.width * 0.3;
const MAX_OUTPUT =
  ifIphoneX(Scaled.screen.width * 0.5) || Scaled.screen.width * 0.5;
const MIN_OUTPUT = 0;

class ShowAllScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.scrollY = new Animated.Value(0);
    this.applyFilter = this.applyFilter.bind(this);
  }

  onScroll() {
    return Animated.event([
      { nativeEvent: { contentOffset: { y: this.scrollY } } },
    ]);
  }

  applyFilter() {
    // TODO apply filter using newly created ednpoint paginator
  }

  render() {
    const listTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_INPUT, MAX_INPUT],
      outputRange: [MAX_OUTPUT, MIN_OUTPUT],
      extrapolate: 'clamp',
    });

    return (
      <ShowAllScreenView
        onPressLeft={NavigationActions.pop}
        data={this.props.data}
        onScroll={this.onScroll()}
        listTopOffset={listTopOffset}
        headerText={this.props.headerText}
        // TODO replace totalAddedProducts with newly added products prop
        totalAddedProducts={this.props.data.length}
        applyFilter={this.applyFilter}
      />
    );
  }
}

ShowAllScreen.propTypes = {
  data: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  headerText: PropTypes.string.isRequired,
};

// TODO change this to be ia passed prop from parent
const mapStateToProps = state => ({
  data: state.inventory.products.popular.data.slice(0, 10), // TODO get actual best deals from specialized endpoint
});

export default connect(
  mapStateToProps,
  null,
)(ShowAllScreen);
