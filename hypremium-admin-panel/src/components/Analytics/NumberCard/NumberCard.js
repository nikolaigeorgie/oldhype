import React, { PureComponent } from 'react';
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';

import InfoCard from '../../Base/InfoCard/InfoCard';
import './NumberCard.css';

class NumberCard extends PureComponent {
  onClick = () => {
    this.props.history.push(this.props.path);
  }

  render() {
    return (
      <div className='NumberCard' id={this.props.id} onClick={this.onClick}>
        <InfoCard title={this.props.title}>
          <p className='nc-value'>{this.props.value}</p>
          <p className='nc-entity'>{this.props.entity + (this.props.value !== 1 ? 'S': '')}</p>
        </InfoCard>
      </div>
    );
  }
}

export default withRouter(NumberCard);

NumberCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  value: PropTypes.number,
  entity: PropTypes.string,
};

NumberCard.defaultProps = {
  id: '',
  value: null,
  entity: '',
};
