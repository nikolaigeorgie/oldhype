import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { BlurView } from 'react-native-blur';
import styles from './styles';
import BottomPanel from '../BottomPanel/index';
import SizesAndPriceHeader from './SizesAndPriceHeader/index';
import SizeAndPriceFlatList from '../../Lists/SizeAndPriceFlatList/index';
import GetNotifiedModal from '../GetNotifiedModal';
import Scaled from '../../../../themes/Scaled';

class SizesAndPriceModal extends Component {
  constructor(props) {
    super(props);

    this.state = {
      getNotifiedIsVisible: false,
    };
    this.toggleModal = this.toggleModal.bind(this);
    this.selectSize = this.selectSize.bind(this);
    this.createOffer = this.createOffer.bind(this);
    this.handleCloseButton = this.handleCloseButton.bind(this);
    this.toggleGetNotifiedModal = this.toggleGetNotifiedModal.bind(this);
  }

  toggleModal() {
    if (this.props.isUserAuthenticated) {
      return this.props.toggleModal();
    }
    // TODO handle navigation for unauthenticated user
  }

  createOffer(selectedSize) {
    this.props.toggleModal();
    this.props.createOffer(selectedSize);
  }

  selectSize(item) {
    this.toggleModal(true);
    this.props.onPress(item.listings[0]);
  }

  handleCloseButton() {
    this.props.toggleModal();
  }

  toggleGetNotifiedModal() {
    this.setState({
      getNotifiedIsVisible: !this.state.getNotifiedIsVisible,
    });
  }

  renderHeaderTitle() {
    if (this.props.product.subcategory.category.name === 'Accessories') {
      return 'SIZES';
    }
    return "US MEN'S SIZES";
  }

  render() {
    return (
      <View style={styles.containerView}>
        <BottomPanel
          closeModal={this.toggleModal}
          modalVisibility={this.props.isVisible}
          modalHeight="100%"
          backdropColor="transparent"
          paddingTop={0}
          disableSwipes
        >
          <BlurView
            style={{ width: Scaled.screen.width, height: Scaled.screen.height }}
            blurType="light"
            blurAmount={10}
          >
            <SizesAndPriceHeader
              onPress={this.handleCloseButton}
              getNotifiedPressed={this.toggleGetNotifiedModal}
              headerText={this.renderHeaderTitle()}
            />
            <SizeAndPriceFlatList
              data={this.props.data}
              selectSize={this.selectSize}
              productId={this.props.productId}
              createOffer={this.createOffer}
              product={this.props.product}
            />
            {/*{*/}
            {/*<IssuesButton count={3} onPress={() => {}} /> // TODO implement this when we allow used items*/}
            {/*}*/}
            {this.props.data.length > 0 && (
              <GetNotifiedModal
                closeModal={this.toggleGetNotifiedModal}
                data={this.props.data}
                productId={this.props.productId}
                isVisible={this.state.getNotifiedIsVisible}
              />
            )}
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
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
      category: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
  isUserAuthenticated: PropTypes.bool.isRequired,
  productId: PropTypes.number.isRequired,
  createOffer: PropTypes.func.isRequired,
};

SizesAndPriceModal.defaultProps = {
  selectedSize: null,
  data: [],
};

export default SizesAndPriceModal;
