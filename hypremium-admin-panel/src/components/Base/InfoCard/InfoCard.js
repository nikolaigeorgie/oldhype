import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './InfoCard.css';

export default class InfoCard extends PureComponent {
  render() {
    return (
      <div className='InfoCard' id={this.props.id}>
        <div className='ic-header'>
          <p>{this.props.title}</p>
        </div>
        <div className='ic-content'>
          {this.props.children}
        </div>
      </div>
    );
  }
}

InfoCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.arrayOf(PropTypes.node)])
};

InfoCard.defaultProps = {
  id: '',
  children: null,
};
