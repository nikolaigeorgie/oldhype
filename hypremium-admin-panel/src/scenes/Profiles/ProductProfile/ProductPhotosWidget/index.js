import React, { Component } from 'react';
import ProductProfileWidgetView from './views';

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

class ProductProfileWidget extends Component {
  constructor(props) {
    super(props);
    this.state = {
      items: props.photos_iphone,
      id: props.id,
      photosOriginal: props.photos_original,
      photosIphone: props.photos_iphone,
      photosThumb: props.photos_thumb
    };
    this.onDragEnd = this.onDragEnd.bind(this);
    this.deleteProductImage = this.deleteProductImage.bind(this);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (prevState.items.length !== nextProps.photos.length) {
      return {
        items: nextProps.photos_iphone,
        id: nextProps.id,
        photosOriginal: nextProps.photos_original,
        photosIphone: nextProps.photos_iphone,
        photosThumb: nextProps.photos_thumb
      };
    }
    return null;
  }

  onDragEnd(result) {
    if (!result.destination) {
      return;
    }

    this.setState(
      {
        items: reorder(
          this.state.items,
          result.source.index,
          result.destination.index
        ),
        photosOriginal: reorder(
          this.state.photosOriginal,
          result.source.index,
          result.source.destination
        ),
        photosIphone: reorder(
          this.state.photosIphone,
          result.source.index,
          result.source.destination
        ),
        photosThumb: reorder(
          this.state.photosThumb,
          result.source.index,
          result.source.destination
        )
      },
      () => {
        this.props.updateProduct({
          id: this.props.id,
          photos_iphone: this.state.photosIphone,
          photos_original: this.state.photosOriginal,
          photos_thumb: this.state.photosThumb,
          photos: this.state.items
        });
      }
    );
  }

  deleteProductImage(id) {
    const deleted = id.substring(0, id.lastIndexOf('-'));
    const shouldDelete = window.confirm(
      'Are you sure you want to delete that image?'
    );
    if (!shouldDelete) return;
    this.props.updateProduct({
      id: this.props.id,
      photos_iphone: this.state.photosIphone.filter(img => {
        const curentImgTrimmed = img.substring(0, img.lastIndexOf('-'));
        return curentImgTrimmed !== deleted;
      }),
      photos_original: this.state.photosOriginal.filter(img => {
        const curentImgTrimmed = img.substring(0, img.lastIndexOf('-'));
        return curentImgTrimmed !== deleted;
      }),
      photos_thumb: this.state.photosThumb.filter(img => {
        const curentImgTrimmed = img.substring(0, img.lastIndexOf('-'));
        return curentImgTrimmed !== deleted;
      }),
      photos: this.state.items.filter(img => {
        const curentImgTrimmed = img.substring(0, img.lastIndexOf('-'));
        return curentImgTrimmed !== deleted;
      })
    });
  }

  render() {
    return (
      <ProductProfileWidgetView
        items={this.state.items}
        onDragEnd={this.onDragEnd}
        deleteImage={this.deleteProductImage}
      />
    );
  }
}

export default ProductProfileWidget;
