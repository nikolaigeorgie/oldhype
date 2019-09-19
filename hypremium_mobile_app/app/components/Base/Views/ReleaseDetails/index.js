import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { connect } from 'react-redux';
import ReleaseDetailsView from './ReleaseDetailsView';
import { countdownFromTo } from '../../../../lib/utils/CountdownTimer';

class ReleaseDetails extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      getNotifiedIsVisible: false,
      timeTillRelease: countdownFromTo(
        moment(),
        moment(props.item.release_date),
      ),
      sizes: this.generateSizesAndPrices(),
    };

    this.toggleGetNotifiedModal = this.toggleGetNotifiedModal.bind(this);
    this.updateTime = this.updateTime.bind(this);
  }

  componentDidMount() {
    this.timer = setInterval(this.updateTime, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleGetNotifiedModal() {
    this.setState({ getNotifiedIsVisible: !this.state.getNotifiedIsVisible });
  }

  generateSizesAndPrices() {
    let sizeArr;
    if (
      this.props.item.product !== null &&
      this.props.item.product !== undefined
    ) {
      sizeArr = this.props.sizes[this.props.item.product.subcategory.name];
    }
    if (sizeArr === undefined) {
      sizeArr = [{ size: 'One Size' }];
    }
    return sizeArr.map(size => ({
      size: size.size,
    }));
  }

  updateTime() {
    let timeTillRelease = countdownFromTo(
      moment(),
      moment(this.props.item.release_date),
    );

    if (timeTillRelease.includes('-')) {
      timeTillRelease = '0 : 0 : 0 : 0';
    }

    this.setState({
      timeTillRelease,
    });
  }

  render() {
    return (
      <ReleaseDetailsView
        item={this.props.item}
        timeTillRelease={this.state.timeTillRelease}
        toggleGetNotifiedModal={this.toggleGetNotifiedModal}
        sizes={this.state.sizes}
        getNotifiedIsVisible={this.state.getNotifiedIsVisible}
      />
    );
  }
}

ReleaseDetails.propTypes = {
  item: PropTypes.shape({
    release_date: PropTypes.string.isRequired,
    product: PropTypes.shape({
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }),
    }),
  }).isRequired,
  sizes: PropTypes.shape({
    // TODO: adjust prop types to correct category in future.
    Socks: PropTypes.arrayOf(
      PropTypes.objectOf(
        PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      ),
    ),
  }).isRequired,
};

const mapStateToProps = state => ({
  sizes: state.static.snippets.sizes,
});

export default connect(
  mapStateToProps,
  null,
)(ReleaseDetails);
