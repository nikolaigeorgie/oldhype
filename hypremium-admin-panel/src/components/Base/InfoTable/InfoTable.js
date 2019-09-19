import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './InfoTable.css';

export default class InfoTable extends PureComponent {
  renderHeaders = (info) => {
    return info.map(info => <p key={info.key}>{info.key}</p>);
  }

  renderContent = (info) => {
    return info.map(info => <p key={info.key}>{info.value}</p>);
  }
  render() {
    return (
      <div className='InfoTable' id={this.props.id}>
        <div className='it-text' id='it-labels'>
          {this.renderHeaders(this.props.info)}
        </div>
        <div className='it-text'>
          {this.renderContent(this.props.info)}
        </div>
      </div>
    );
  }
}

InfoTable.propTypes = {
  id: PropTypes.string,
  info: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.element]),
    })
  ),
};

InfoTable.defaultProps = {
  id: '',
};
