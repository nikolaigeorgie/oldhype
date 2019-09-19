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
        // TODO verify functionality and if isHorizontalList is necessary (ask design)
        isHorizontalList={this.state.isHorizontalList}
      />
    );
  }

  render() {
    return (
      <CategoriesHorizontalListView
        data={this.props.categories}
        isHorizontalList={this.state.isHorizontalList}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

CategoriesHorizontalList.propTypes = {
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
};

const mapStateToProps = state => ({
  categories: state.inventory.categories.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(CategoriesHorizontalList);
