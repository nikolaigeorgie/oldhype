import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import HighestOffersListView from './Views';
import HighestOffersListItem from '../../ListItems/HighestOffersListItem';

const keyExtractor = (item, index) => `HighestOffers.${index}`;

class HighestOffersList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isHorizontalList: true,
    };

    this.onPressHeader = this.onPressHeader.bind(this);
    this.renderItem = this.renderItem.bind(this);
  }

  onPressHeader() {
    this.setState({ isHorizontalList: !this.state.isHorizontalList });
  }

  renderItem({ item }) {
    return (
      <HighestOffersListItem
        item={item}
        isHorizontalList={this.state.isHorizontalList}
        componentId={this.props.componentId}
      />
    );
  }

  render() {
    if (this.props.highestOffers.length === 0) {
      return null;
    }
    return (
      <HighestOffersListView
        data={this.props.highestOffers}
        isHorizontalList={this.state.isHorizontalList}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

HighestOffersList.propTypes = {
  highestOffers: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      highest_offer: PropTypes.number.isRequired,
    }),
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  highestOffers: state.inventory.products.highestOffers.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(HighestOffersList);
