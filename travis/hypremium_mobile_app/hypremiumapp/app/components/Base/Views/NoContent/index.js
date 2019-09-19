import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import NoContentView from './Views/index';

class NoContent extends PureComponent {
  render() {
    return (
      <NoContentView
        noResultsText={this.props.noResultsText}
        marginTop={this.props.marginTop}
        image={this.props.image}
        tintColor={this.props.tintColor}
        loading={this.props.loading}
      />
    );
  }
}

NoContent.propTypes = {
  noResultsText: PropTypes.string.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  image: PropTypes.number.isRequired,
  tintColor: PropTypes.string,
  loading: PropTypes.bool,
};

NoContent.defaultProps = {
  marginTop: 0,
  tintColor: '#D8D8D8',
  loading: false,
};

export default NoContent;
