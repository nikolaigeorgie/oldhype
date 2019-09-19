import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ViewingsView from './ViewingsView';

class Viewings extends PureComponent {
  renderViewsText() {
    const { weeklyView, textIsVisible } = this.props;
    if (textIsVisible) {
      return `${weeklyView} Viewings Today`;
    }
    return `${weeklyView}`;
  }

  render() {
    return (
      <ViewingsView
        weeklyView={this.renderViewsText()}
        style={this.props.style}
        textIsVisible={this.props.textIsVisible}
        height={this.props.height}
        width={this.props.width}
      />
    );
  }
}

Viewings.propTypes = {
  weeklyView: PropTypes.number.isRequired,
  style: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  textIsVisible: PropTypes.bool,
  height: PropTypes.number,
  width: PropTypes.number,
};

Viewings.defaultProps = {
  textIsVisible: false,
  height: 20,
  width: 20,
};

export default Viewings;
