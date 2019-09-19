import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { convert, uploadImage, prepForUpload } from '../../../lib/ConvertImage';

class AddProductImageButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      value: null
    };
    this.handleChange = this.handleChange.bind(this);
  }

  async handleChange({ target: { files } }) {
    try {
      const results = await convert(files);
      const preppedImages = prepForUpload(results);
      const bit64Image = preppedImages[0];
      const response = await uploadImage(bit64Image);
      const { iphone, original, thumb } = response;
      await this.props.updateProduct({
        id: this.props.id,
        photos_iphone: this.props.photos_iphone.concat([iphone]),
        photos_original: this.props.photos_original.concat([original]),
        photos_thumb: this.props.photos_thumb.concat([thumb]),
        photos: this.props.photos.concat([iphone])
      });
    } catch (e) {
      alert(e);
    }
  }

  render() {
    return (
      <div class="upload-btn-wrapper">
        <button className="btn">Add image</button>
        <input
          type="file"
          name="myfile"
          accept=".png, .jpg, .jpeg"
          style={{
            height: '100%',
            width: '100%'
          }}
          value={this.state.value}
          onChange={this.handleChange}
        />
      </div>
    );
  }
}

AddProductImageButton.defaultProps = {
  photos_iphone: [],
  photos_thumb: [],
  photos_original: [],
  photos: []
};

AddProductImageButton.propTypes = {
  id: PropTypes.number.isRequired,
  photos_iphone: PropTypes.array,
  photos_thumb: PropTypes.array,
  photos_original: PropTypes.array,
  photos: PropTypes.array
};

export default AddProductImageButton;
