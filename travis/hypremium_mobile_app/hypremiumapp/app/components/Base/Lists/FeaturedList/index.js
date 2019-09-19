import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import FeaturedListView from './Views';
import FeaturedListItem from '../../ListItems/FeaturedListItem';

const keyExtractor = data => {
  return `FeaturedList.${data.id}`;
};

const renderItem = (data, index) => {
  return <FeaturedListItem item={data} index={index} />;
};

class FeaturedList extends PureComponent {
  render() {
    const { features } = this.props;
    return (
      <FeaturedListView
        featuredItems={features}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    );
  }
}

FeaturedList.propTypes = {
  features: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      images: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      background_image: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

const mapStateToProps = state => {
  return { features: state.inventory.features };
};

export default connect(
  mapStateToProps,
  null,
)(FeaturedList);
