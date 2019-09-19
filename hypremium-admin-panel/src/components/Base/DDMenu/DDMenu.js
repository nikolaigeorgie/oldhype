import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

import './DDMenu.css';

export default class DDMenu extends PureComponent {
  constructor(props) {
    super(props);
    this.state = { value: this.props.value };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.value !== prevState.value) {
      return { value: nextProps.value };
    }
    return null;
  }

  render() {
    return (
      <div className="DDMenu" id={this.props.id}>
        {this.props.label ? <p>{this.props.label}</p> : null}
        <select
          className="ddm-input"
          value={this.state.value.toString()}
          onChange={this.props.onChange}
        >
          <option value="">Select your option</option>
          {this.props.options.map(option => (
            <option selected={this.state.value === option.value} value={option.value} key={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    );
  }
}

DDMenu.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  options: PropTypes.array.isRequired
};
