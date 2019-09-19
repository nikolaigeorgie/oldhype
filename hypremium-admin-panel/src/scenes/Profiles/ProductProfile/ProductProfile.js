import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import {
  getProduct,
  editProduct,
  clearProduct,
  updateProductState,
  rejectProduct
} from '../../../services/inventory/productProfile/actions.js';
import DeleteListingButton from '../../../components/DeleteListingButton';
import Edit from 'react-icons/lib/fa/edit';
import ListingTable from '../../../components/Tables/ListingTable/ListingTable';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';
import AddProductImageButton from '../../../components/Base/AddProductImageButton';
import ARButton from '../../../components/ARButton/ARButton';
import ToolbarButton from '../../../components/Base/ToolbarButton/ToolbarButton';
import PPEditModal from './PPEditModal/PPEditModal';
import ProductPhotosWidget from './ProductPhotosWidget';

import './ProductProfile.css';

class ProductProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      editModal: false,
      name: this.props.product ? this.props.product.name : '',
      sku: this.props.product ? this.props.product.sku : '',
      color: this.props.product ? this.props.product.color : '',
      category_id: this.props.product
        ? this.props.product.subcategory.category_id
        : -1,
      subcategory_id: this.props.product
        ? this.props.product.subcategory_id
        : -1,
      brand_id: this.props.product ? this.props.product.brand_id : -1
    };
  }

  componentDidMount() {
    this.props.getProduct(this.props.match.params.id);
  }

  componentWillUnmount() {
    this.props.clearProduct();
  }

  productInfo = () => {
    const info = [
      { key: 'product_id:', value: this.props.product.id },
      { key: 'sku:', value: this.props.product.sku || 'N/A' },
      { key: 'name:', value: this.props.product.name || 'N/A' },
      { key: 'brand:', value: this.props.product.brand.name || 'N/A' },
      { key: 'color:', value: this.props.product.color || 'N/A' },
      {
        key: 'category:',
        value: this.props.product.subcategory.category.name || 'N/A'
      },
      {
        key: 'subcategory:',
        value: this.props.product.subcategory.name || 'N/A'
      }
    ];
    return <InfoTable id="pp-product-info-table" info={info} />;
  };

  productStats = () => {
    const info = [
      { key: 'state:', value: this.props.product.state || 'N/A' },
      {
        key: 'total_new_listings:',
        value: this.props.product.total_new_listings
      },
      { key: 'total_views:', value: this.props.product.total_views }
    ];
    return <InfoTable id="pp-product-stats" info={info} />;
  };

  updateProduct = () => {
    const {
      sku,
      color,
      category_id,
      subcategory_id,
      brand_id,
      name
    } = this.state;
    this.props.editProduct({
      id: this.props.product.id,
      sku,
      color,
      category_id,
      subcategory_id,
      brand_id,
      name
    });
    this.toggleEditModal();
  };

  update = () => {
    const { product } = this.props;
    if (product.photos === null || product.photos.length === 0) {
      alert('error with product');
      return;
    }
    if (product.photos_thumb === null || product.photos_thumb.length === 0) {
      alert('error with product');
      return;
    }
    if (
      product.photos_original === null ||
      product.photos_original.length === 0
    ) {
      alert('error with product');
      return;
    }

    if (product.photos_iphone === null || product.photos_iphone.length === 0) {
      alert('error with product');
      return;
    }

    this.props.updateProductState(product.id, 'approve');
  };

  handleInputChange = field => async e => {
    const numFields = ['category_id', 'subcategory_id', 'brand_id'];
    const nextState = Object.assign({}, this.state);
    nextState[field] = numFields.includes(field)
      ? parseInt(e.target.value, 10)
      : e.target.value;
    await this.setState({ ...nextState });
  };

  toggleEditModal = () => {
    this.setState({
      editModal: !this.state.editModal,
      name: this.props.product.name || '',
      sku: this.props.product.sku || '',
      subcategory_id: this.props.product.subcategory_id || -1,
      category_id: this.props.product.subcategory.category_id || -1,
      color: this.props.product.color || '',
      brand_id: this.props.product.brand_id || -1
    });
  };

  render() {
    if (this.props.product !== null && this.props.product.brand !== null) {
      return (
        <div className="ProductProfile">
          <DeleteListingButton listingId={this.props.product.id} isProduct />
          <InfoCard title="Product Profile" id="pp-product-info">
            <div id="pp-photo">
              <img src={this.props.product.photos[0]} alt="" />
              <ToolbarButton onClick={this.toggleEditModal}>
                <Edit />
              </ToolbarButton>
            </div>
            {this.productInfo()}
          </InfoCard>
          <div>
            <InfoCard id="pp-stats" title="Stats">
              {this.productStats()}
            </InfoCard>

            {this.props.product.state === 'pending' && (
              <InfoCard id="pp-alert" title="Alert">
                This product is pending approval.
                <ARButton
                  id="pp-ar-button"
                  onAccept={() => {
                    if (
                      window.confirm(
                        `Are you sure you want to APPROVE this product: ${
                          this.props.product.name
                        }?`
                      )
                    )
                      this.update();
                  }}
                  onReject={() => {
                    if (
                      window.confirm(
                        `Are you sure you want to REJECT this product: ${
                          this.props.product.name
                        }?`
                      )
                    )
                      this.props.rejectProduct(this.props.product.id);
                  }}
                />
              </InfoCard>
            )}
          </div>
          <AddProductImageButton
            updateProduct={this.props.editProduct}
            photos_thumb={
              this.props.product.photos_thumb !== null
                ? this.props.product.photos_thumb
                : []
            }
            photos_original={
              this.props.product.photos_original !== null
                ? this.props.product.photos_original
                : []
            }
            photos_iphone={
              this.props.product.photos_iphone !== null
                ? this.props.product.photos_iphone
                : []
            }
            photos={
              this.props.product.photos !== null
                ? this.props.product.photos
                : []
            }
            id={this.props.product.id}
          />
          <ProductPhotosWidget
            updateProduct={this.props.editProduct}
            photos_thumb={this.props.product.photos_thumb}
            photos_original={this.props.product.photos_original}
            photos_iphone={this.props.product.photos_iphone}
            photos={this.props.product.photos}
            id={this.props.product.id}
          />
          {this.props.listings && this.props.listings.results.length !== 0 && (
            <InfoCard id="pp-listings" title="Listings">
              <ListingTable
                height={
                  this.props.listings.results.length > 10
                    ? 385
                    : 35 + this.props.listings.results.length * 35
                }
              />
            </InfoCard>
          )}
          <PPEditModal
            isOpen={this.state.editModal}
            onRequestClose={this.toggleEditModal}
            onChange={this.handleInputChange}
            name={this.state.name}
            sku={this.state.sku}
            color={this.state.color}
            category_id={this.state.category_id}
            subcategory_id={this.state.subcategory_id}
            brand_id={this.state.brand_id}
            save={this.updateProduct}
          />
        </div>
      );
    }
    return null;
  }
}

ProductProfile.propTypes = {
  getProduct: PropTypes.func.isRequired,
  editProduct: PropTypes.func.isRequired,
  match: PropTypes.object.isRequired,
  product: PropTypes.object,
  listings: PropTypes.object,
  rejectProduct: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
  product: state.inventory.productProfile,
  listings: state.inventory.listings
});

const mapDispatchToProps = dispatch => ({
  rejectProduct: id => {
    dispatch(rejectProduct(id));
  },
  getProduct: id => {
    dispatch(getProduct(id));
  },
  clearProduct: () => {
    dispatch(clearProduct());
  },
  editProduct: product => {
    dispatch(editProduct(product));
  },
  updateProductState: (id, eventType) => {
    dispatch(updateProductState(id, eventType));
  }
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProductProfile);
