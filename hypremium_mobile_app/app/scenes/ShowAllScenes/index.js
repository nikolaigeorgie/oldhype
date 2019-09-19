import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import ShowAllScenesView from './Views';

class ShowAllScenes extends PureComponent {
  constructor(props) {
    super(props);
    this.popBack = this.popBack.bind(this);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <ShowAllScenesView
        onPressLeft={this.popBack}
        headerText={this.props.headerText}
        totalAddedProducts={this.props.totalAddedProducts}
      >
        {this.props.children}
      </ShowAllScenesView>
    );
  }
}

ShowAllScenes.propTypes = {
  headerText: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  componentId: PropTypes.string.isRequired,
  totalAddedProducts: PropTypes.number.isRequired,
};

export default ShowAllScenes;
