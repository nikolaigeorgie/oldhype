import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { BlurView } from 'react-native-blur';
import { Actions as NavigationActions } from 'react-native-router-flux';
import styles from './styles';
import BottomPanel from '../BottomPanel/index';
import SizesAndPriceHeader from './SizesAndPriceHeader/index';
import SizeAndPriceFlatList from '../../Lists/SizeAndPriceFlatList/index';
import SizesButton from '../../Buttons/SizesButton/index';

class SizesAndPriceModal extends Component {
  constructor(props) {
    super(props);

    this.toggleModal = this.toggleModal.bind(this);
    this.selectSize = this.selectSize.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.handleCloseButton = this.handleCloseButton.bind(this);
  }

  toggleModal() {
    if (this.props.isUserAuthenticated) {
      return this.props.toggleModal();
    }
    return NavigationActions.popTo('launchScreen');
  }

  createOffer(selectedSize) {
    this.props.toggleModal();
    this.props.createOffer(selectedSize);
  }

  selectSize(item) {
    this.toggleModal();
    this.props.onPress(item.listings[0]);
  }

  handleCloseButton() {
    this.props.toggleModal(this.props.fromBuyButton);
  }

  render() {
    return (
      <View style={styles.containerView}>
        <SizesButton
          selectedSize={this.props.selectedSize}
          onPress={this.toggleModal}
          loading={this.props.loading}
          lowestPrice={this.props.lowestPrice}
        />
        <BottomPanel
          closeModal={this.toggleModal}
          modalVisibility={this.props.isVisible}
          modalHeight="100%"
          disableSwipes
          backdropColor="transparent"
          paddingTop={0}
        >
          <BlurView
            style={{ width: '100%', height: '100%', paddingTop: 30 }}
            blurType="light"
            blurAmount={10}
          >
            <SizesAndPriceHeader
              onPress={this.handleCloseButton}
              headerText="US MEN'S SIZES"
            />
            <SizeAndPriceFlatList
              data={this.props.data}
              selectSize={this.selectSize}
              productId={this.props.productId}
              createOffer={this.createOffer}
              makeOfferPressed={this.props.makeOfferPressed}
            />
            {/*
              <IssuesButton count={3} onPress={() => {}} /> // TODO implement this when we allow used items
            */}
          </BlurView>
        </BottomPanel>
      </View>
    );
  }
}

SizesAndPriceModal.propTypes = {
  toggleModal: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
  selectedSize: PropTypes.shape({
    size: PropTypes.string.isRequired,
  }),
  onPress: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.string.isRequired,
      listings: PropTypes.arrayOf(
        PropTypes.shape({
          asking_price: PropTypes.number.isRequired,
        }),
      ).isRequired,
    }),
  ),
  isUserAuthenticated: PropTypes.bool.isRequired,
  productId: PropTypes.number.isRequired,
  createOffer: PropTypes.func.isRequired,
  fromBuyButton: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  lowestPrice: PropTypes.number.isRequired,
  makeOfferPressed: PropTypes.bool.isRequired,
};

SizesAndPriceModal.defaultProps = {
  selectedSize: null,
  data: [],
};

export default SizesAndPriceModal;
