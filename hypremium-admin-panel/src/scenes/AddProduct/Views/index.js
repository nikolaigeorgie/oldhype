import React, { Component } from 'react';
import { connect } from 'react-redux';
import { addProduct } from '../../../services/inventory/productProfile/actions';
import {
  activateLoading,
  deactivateLoading
} from '../../../services/ui/loading/actions';
import { convert, uploadArray } from '../../../lib/ConvertImage';

import './styles.css';

class AddProductView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      color: '',
      subcategory: -1,
      category: -1,
      brand: -1,
      iphone: [],
      thumb: [],
      original: []
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.storePhotos = this.storePhotos.bind(this);
    this.storeRef = this.storeRef.bind(this);
    this.checkIfValid = this.checkIfValid.bind(this);
  }

  storeRef(ref) {
    this.fileInput = ref;
  }

  checkIfValid() {
    const { subcategory, brand, iphone, thumb, original, name } = this.state;
    if (subcategory === -1 || brand === -1) {
      alert('make sure you provide a subcategory and brand');
      return false;
    }
    if (iphone.length === 0 || thumb.length === 0 || original.length === 0) {
      alert('provide images or wait for images to load if you provided them');
      return false;
    }
    if (name === '') {
      alert('provide a name');
      return false;
    }
    return true;
  }

  handleChange(e) {
    const name = e.target.name;
    const value =
      name === 'subcategory' || name === 'category' || name === 'brand'
        ? parseInt(e.target.value, 10)
        : e.target.value;
    let change = { [name]: value };
    this.setState(change);
  }

  handleSubmit(event) {
    const { dispatch } = this.props;
    event.preventDefault();
    if (this.props.loading !== 0) {
      alert('wait a second, currently loading');
    }
    const isValid = this.checkIfValid();
    if (!isValid) return;
    dispatch(
      addProduct(
        {
          name: this.state.name,
          subcategory_id: this.state.subcategory,
          brand_id: this.state.brand,
          photos: this.state.iphone,
          photos_original: this.state.original,
          photos_iphone: this.state.iphone,
          photos_thumb: this.state.thumb,
          color: this.state.color
        },
        id => {
          window.alert(`succces, product id: ${id}`);
          this.setState(
            {
              name: '',
              color: '',
              subcategory: -1,
              category: -1,
              brand: -1,
              iphone: [],
              thumb: [],
              original: []
            },
            () => {
              this.fileInput.value = '';
            }
          );
        }
      )
    );
  }

  async storePhotos({ target: { files } }) {
    try {
      this.props.dispatch(activateLoading());
      const images = await convert(files);
      const imgArray = await uploadArray(images);
      const change = imgArray.reduce((acc, curr) => {
        return Object.assign(acc, curr, {});
      }, {});
      await this.setState(change);
      this.props.dispatch(deactivateLoading());
    } catch (error) {
      this.props.dispatch(deactivateLoading());
      alert(error);
    }
  }
  render() {
    const { categories, subcategories } = this.props;
    const { category } = this.state;

    const filteredSubcategories =
      category === -1
        ? subcategories
        : subcategories.filter(subcat => {
            const iscategory = subcat.category_id === category;
            return iscategory;
          });

    return (
      <form onSubmit={this.handleSubmit}>
        <div>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.handleChange}
            />
          </label>
          <label>
            Color:
            <input
              type="text"
              name="color"
              value={this.state.color}
              onChange={this.handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Category:
            <select
              name={'category'}
              defaultValue={this.state.category}
              onChange={this.handleChange}
            >
              <option value={-1} disabled>
                select category
              </option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Subcategory:
            <select
              name={'subcategory'}
              defaultValue={this.state.subcategory}
              onChange={this.handleChange}
            >
              <option value={-1} disabled>
                select subcategory
              </option>
              {filteredSubcategories.map(subcat => (
                <option key={subcat.id} value={subcat.id}>
                  {subcat.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Brand:
            <select
              name="brand"
              defaultValue={this.state.brand}
              onChange={this.handleChange}
            >
              <option value={-1} disabled>
                select brand
              </option>
              {this.props.brands.map(brand => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <label>
            Upload product Images:
            <input
              accept=".png, .jpg, .jpeg"
              type="file"
              ref={this.storeRef}
              onChange={this.storePhotos}
              multiple
            />
          </label>
        </div>
        <input type="submit" value="Submit" />
      </form>
    );
  }
}

const mapStateToProps = state => ({
  categories: state.inventory.categories,
  subcategories: state.inventory.subcategories,
  brands: state.inventory.brands,
  loading: state.ui.loading
});

export default connect(
  mapStateToProps,
  null
)(AddProductView);
