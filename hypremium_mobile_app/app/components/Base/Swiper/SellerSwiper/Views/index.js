import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Swiper from 'react-native-swiper';
import SellerSwiperPage from '../SellerSwiperPage';
import styles from './styles';

class SellerSwiperView extends PureComponent {
  render() {
    const { pages, handleIndexChange, swiperIndex, haveVisited } = this.props;

    return (
      <View style={styles.container}>
        <Swiper
          showsButtons={false}
          dot={<View style={styles.dot} />}
          activeDot={<View style={styles.activeDot} />}
          onIndexChanged={handleIndexChange}
          loop={false}
          bounces
          contentInsetAdjustmentBehavior="never"
        >
          {pages.map(({ animation, header, body, showDisclaimer }) => (
            <SellerSwiperPage
              animation={animation}
              header={header}
              body={body}
              showDisclaimer={showDisclaimer}
              swiperIndex={swiperIndex}
              key={`${header}.${animation}`}
              haveVisited={haveVisited}
            />
          ))}
        </Swiper>
      </View>
    );
  }
}

SellerSwiperView.propTypes = {
  pages: PropTypes.arrayOf(
    PropTypes.shape({
      animation: PropTypes.number.isRequired,
      header: PropTypes.string.isRequired,
      body: PropTypes.string.isRequired,
      showDisclaimer: PropTypes.bool,
    }),
  ).isRequired,
  handleIndexChange: PropTypes.func.isRequired,
  swiperIndex: PropTypes.number.isRequired,
  haveVisited: PropTypes.bool.isRequired,
};

export default SellerSwiperView;
