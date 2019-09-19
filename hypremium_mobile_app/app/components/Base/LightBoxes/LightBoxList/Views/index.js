import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { ScrollView, View } from 'react-native';
import { Colors } from '../../../../../themes';
import styles from './styles';
import SellerSwiperView from '../../../Swiper/SellerSwiper/Views';

class LightBoxListView extends Component {
  constructor(props) {
    super(props);
    this.renderDots = this.renderDots.bind(this);
  }

  renderDots(data) {
    return data.map((item, index) => (
      <View
        style={[
          styles.dot,
          {
            backgroundColor:
              this.props.currentIndex === index
                ? Colors.HDarkGray
                : Colors.HMediumGray,
          },
        ]}
      />
    ));
  }

  render() {
    return (
      <View
        style={[
          { overflow: 'hidden' },
          this.props.showPriceConfirmation && styles.checkoutHeightContainer,
          this.props.showPriceConfirmation && { width: this.props.imageWidth },
        ]}
      >
        <ScrollView
          horizontal
          pagingEnabled
          backgroundColor
          ref={this.props.registerRef}
          showsHorizontalScrollIndicator={false}
          style={styles.scrollStyle}
          contentContainerStyle={styles.contentContainerStyle}
          contentInsetAdjustmentBehavior="never"
          onScroll={this.props.onScroll}
          scrollEventThrottle={1}
        >
          {this.props.renderItem(this.props.data)}
        </ScrollView>
        {!this.props.dotsIsHidden && (
          <View style={styles.dotsContainer}>
            {this.renderDots(this.props.data)}
          </View>
        )}
      </View>
    );
  }
}

LightBoxListView.propTypes = {
  data: PropTypes.arrayOf(PropTypes.string).isRequired,
  renderItem: PropTypes.func.isRequired,
  onScroll: PropTypes.func.isRequired,
  registerRef: PropTypes.func.isRequired,
  currentIndex: PropTypes.number.isRequired,
  showPriceConfirmation: PropTypes.bool.isRequired,
  dotsIsHidden: PropTypes.bool.isRequired,
  imageWidth: PropTypes.number.isRequired,
};

export default LightBoxListView;
