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
        loading={this.props.loading}
        isGrey={this.props.isGrey}
        isLarge={this.props.isLarge}
      />
    );
  }
}

NoContent.propTypes = {
  noResultsText: PropTypes.string.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  image: PropTypes.number.isRequired,
  loading: PropTypes.bool,
  isLarge: PropTypes.bool,
  isGrey: PropTypes.bool,
};

NoContent.defaultProps = {
  marginTop: 0,
  loading: false,
  isLarge: false,
  isGrey: false,
};

export default NoContent;
