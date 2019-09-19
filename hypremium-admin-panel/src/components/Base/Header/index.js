import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './index.css';

class Header extends PureComponent {
  render() {
    return (
      <div className="order-header">
        <p>{this.props.title}</p>
      </div>
    );
  }
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
};

export default Header;
