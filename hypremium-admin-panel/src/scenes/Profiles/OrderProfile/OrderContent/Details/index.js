import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './index.css';

class Details extends PureComponent {
  render() {
    const { details } = this.props;
    return (
      <div className={`details order-content-item`}>
        {details && (
          <ul className={'product-details'} id={'productList'}>
            {details.map((entry, index) => {
              if (index === 0) {
                return (
                  <li key={entry.key} className={'detail-key'}>
                    <p>{details[0].value ? details[0].value : 'no name'}</p>
                  </li>
                );
              }
              return (
                <li className={'product-detail'} key={entry.key}>
                  <div className={`detail detail-key`}>
                    <p>{entry.key}</p>
                  </div>
                  <div
                    className={`detail ${
                      entry.key === 'State: ' ? 'state' : ''
                    }`}
                  >
                    <p
                      id={`${
                        entry.value === 'Warehouse Accepted' ? 'accepted' : ''
                      }${
                        entry.value === 'Warehouse Rejected' ? 'rejected' : ''
                      }`}
                    >
                      {entry.value ? entry.value : 'none'}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
}

Details.propTypes = {
  details: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ),
};

export default Details;
