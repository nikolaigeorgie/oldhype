import React, { Component } from 'react';
import PropTypes from 'prop-types';
import LightBoxListView from './Views';
import ProductLightBox from '../LightBoxCards/ProductLightBox';
import BlurredProductLightBox from '../LightBoxCards/BlurredProductLightBox';
import Scaled from '../../../../themes/Scaled';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';

class LightBoxList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
    };
    this.page = 0;
    this.renderItem = this.renderItem.bind(this);
    this.onScroll = this.onScroll.bind(this);
  }

  onScroll(event) {
    const xOffset = event.nativeEvent.contentOffset.x;
    const screenWidth = Scaled.screen.width;
    const currentIndex = parseInt(xOffset / screenWidth, 10);
    this.setState({ currentIndex });
    const page = Math.round(xOffset / Scaled.screen.width);
    if (this.page !== page) {
      triggerHapticFeedback();
      this.page = page;
    }
  }

  renderItem(data) {
    return data.map((item, index) => this.renderLightBox(item, index));
  }

  renderLightBox(item, index) {
    if (this.props.isUniqueLightBox) {
      return (
        <BlurredProductLightBox
          product={this.props.product}
          photo={item}
          key={index}
          imageHeight={this.props.imageHeight}
          imageWidth={this.props.imageWidth}
          isProductDetailsView={this.props.isProductDetailsView}
          backgroundColor={this.props.backgroundColor}
          bottom={this.props.bottom}
          isDisabled
          isUniqueLightBox={this.props.isUniqueLightBox}
          isHighResPhoto={this.props.isHighResPhoto}
          opened={this.props.opened}
          index={index}
        />
      );
    }

    return (
      <ProductLightBox
        photo={item}
        key={index}
        product={this.props.product}
        imageHeight={this.props.imageHeight}
        imageWidth={this.props.imageWidth}
        isProductDetailsView={this.props.isProductDetailsView}
        backgroundColor={this.props.backgroundColor}
        bottom={this.props.bottom}
        isDisabled
        isUniqueLightBox={this.props.isUniqueLightBox}
        isHighResPhoto={this.props.isHighResPhoto}
        opened={this.props.opened}
        index={index}
      />
    );
  }

  render() {
    return (
      <LightBoxListView
        data={this.props.data}
        backgroundColor={this.props.backgroundColor}
        renderItem={this.renderItem}
        imageWidth={this.props.imageWidth}
        registerRef={this.props.registerRef}
        onScroll={this.onScroll}
        dotsIsHidden={this.props.dotsIsHidden}
        currentIndex={this.state.currentIndex}
        showPriceConfirmation={this.props.showPriceConfirmation}
      />
    );
  }
}

LightBoxList.propTypes = {
  data: PropTypes.arrayOf(PropTypes.string).isRequired,
  imageHeight: PropTypes.number.isRequired,
  backgroundColor: PropTypes.string.isRequired,
  imageWidth: PropTypes.number.isRequired,
  product: PropTypes.shape({
    photos: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  bottom: PropTypes.number.isRequired,
  registerRef: PropTypes.func.isRequired,
  dotsIsHidden: PropTypes.bool.isRequired,
  isProductDetailsView: PropTypes.bool.isRequired,
  isHighResPhoto: PropTypes.bool.isRequired,
  isUniqueLightBox: PropTypes.bool.isRequired,
  showPriceConfirmation: PropTypes.bool.isRequired,
  opened: PropTypes.bool.isRequired,
};

export default LightBoxList;
