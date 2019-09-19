import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import CategoryItem from '../../ListItems/CategoryItem';
import CategoriesHorizontalListView from './Views';

const keyExtractor = (item, index) => `CategoriesHorizontalList.${index}`;

class CategoriesHorizontalList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isHorizontalList: true,
    };

    this.renderItem = this.renderItem.bind(this);
    this.onPressHeader = this.onPressHeader.bind(this);
  }

  onPressHeader() {
    this.setState({ isHorizontalList: !this.state.isHorizontalList });
  }

  renderItem({ item }) {
    return (
      <CategoryItem
        item={item}
        componentId={this.props.componentId}
        isV2={this.props.isV2}
        isHorizontalList={this.state.isHorizontalList}
      />
    );
  }

  render() {
    if (this.props.categories.length === 0) {
      return null;
    }
    return (
      <CategoriesHorizontalListView
        isV2={this.props.isV2}
        data={this.props.categories}
        isHorizontalList={this.state.isHorizontalList}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

CategoriesHorizontalList.defaultProps = {
  isV2: false,
};

CategoriesHorizontalList.propTypes = {
  isV2: PropTypes.bool,
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photo_thumb: PropTypes.string.isRequired,
      total_views: PropTypes.number.isRequired,
      daily_views: PropTypes.number.isRequired,
      weekly_views: PropTypes.number.isRequired,
      total_new_listings: PropTypes.number.isRequired,
    }),
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  categories: state.inventory.categories.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(CategoriesHorizontalList);
