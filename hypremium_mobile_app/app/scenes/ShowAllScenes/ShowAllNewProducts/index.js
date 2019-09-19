import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import ShowAllScenes from '../index';
import NewProductsList from '../../../components/Base/Lists/NewProductsList';
import Scaled from '../../../themes/Scaled';

class ShowAllNewProducts extends PureComponent {
  render() {
    return (
      <ShowAllScenes
        headerText={this.props.headerText}
        componentId={this.props.componentId}
        totalAddedProducts={this.props.newProductsCount}
      >
        <NewProductsList
          horizontal={false}
          isShowAll
          marginTop={Scaled.screen.height * 0.25}
        />
      </ShowAllScenes>
    );
  }
}

ShowAllNewProducts.propTypes = {
  componentId: PropTypes.string.isRequired,
  headerText: PropTypes.string.isRequired,
  newProductsCount: PropTypes.number.isRequired,
};

const mapStateToProps = state => ({
  newProductsCount: state.inventory.products.newestProducts.data.count,
});

export default connect(
  mapStateToProps,
  null,
)(ShowAllNewProducts);
