import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './InputTextFieldLight.css';

export default class InputTextFieldLight extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      inputStyles: 'itf-placeholder',
      empty: true
    };

    this.render = this.render.bind(this);
    this.animateUp = this.animateUp.bind(this);
    this.animateDown = this.animateDown.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.pClick = this.pClick.bind(this);
  }

  animateUp() {
    this.setState({ inputStyles: 'itf-placeholder itf-active-transition' });
  }

  animateDown() {
    this.setState({
      inputStyles: this.state.empty
        ? 'itf-placeholder'
        : 'itf-placeholder itf-active-transition'
    });
  }

  handleChange(event) {
    this.props.handleChange(event);
    if (this.state.empty && this.input.value) {
      this.setState({ empty: false });
    } else if (!this.state.empty && !this.input.value) {
      this.setState({ empty: true });
    }
  }

  pClick() {
    this.input.focus();
  }

  render() {
    return (
      <div className="itf-container">
        <p className={this.state.inputStyles} onClick={this.pClick}>
          {this.props.placeholder}
        </p>
        <input
          ref={input => (this.input = input)}
          className="InputTextFieldLight"
          onFocus={this.animateUp}
          onBlur={this.animateDown}
          onChange={this.handleChange}
          placeholder=""
          type={this.props.type}
          name={this.props.name}
          onKeyPress={this.props.onKeyPress}
          autoComplete={this.props.autoComplete}
        />
        {this.props.responsibleForError &&
          this.props.displayError && (
            <p className="itf-errorMessage">
              The username and password you’ve entered don't match any account.
            </p>
          )}
      </div>
    );
  }
}

InputTextFieldLight.proptypes = {
  displayError: PropTypes.bool,
  responsibleForError: PropTypes.bool,
  name: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onKeyPress: PropTypes.func.isRequired,
  autoComplete: PropTypes.string,
  type: PropTypes.string
};

InputTextFieldLight.defaultProps = {
  type: 'text',
  spellCheck: 'false',
  displayError: false,
  responsibleForError: false,
  autoComplete: ''
};
