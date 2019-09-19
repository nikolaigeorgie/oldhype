import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './InputTextFieldDark.css';

export default class InputTextFieldDark extends PureComponent {
  render() {
    return (
      <div className='InputTextFieldDark' id={this.props.id}>
        {this.props.label ? <p>{this.props.label}</p> : null}
        <input
          onChange={this.props.onChange}
          onKeyPress={this.props.onKeyPress}
          value={this.props.value}
          placeholder={this.props.placeholder}
        />
      </div>
    );
  }
}

InputTextFieldDark.propTypes = {
  onChange: PropTypes.func.isRequired,
  onKeyPress: PropTypes.func,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  id: PropTypes.string,
};

InputTextFieldDark.defaultProps = {
  onKeyPress: () => {},
  label: null,
  placeholder: '',
  value: '',
  id: null,
  type: 'text',
  spellCheck: 'false',
};
