import React, { PureComponent } from 'react';
import { FlatList, Animated, View, RefreshControl } from 'react-native';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BlurredCard from '../../ListItems/BlurredCard/index';
import styles from './styles';
import TwoColumnLoader from '../../../Lottie/Loaders/TwoColumnLoader';
import TwoColumnOffsetLoader from '../../../Lottie/Loaders/TwoColumnOffsetLoader';
import NoContent from '../../Views/NoContent';
import { Images, Scaled } from '../../../../themes';

const ANIMATION_TO_TOP_DELAY = 100;

class BlurredCardList extends PureComponent {
  constructor(props) {
    super(props);

    this.renderKeyExtractor = this.renderKeyExtractor.bind(this);
    this.setFlatlistRef = this.setFlatlistRef.bind(this);
    this.renderItem = this.renderItem.bind(this);
  }

  setFlatlistRef(ref) {
    this.flatlist = ref;
  }

  scrollToTop() {
    setTimeout(() => {
      this.flatlist.scrollToOffset({ x: 0, y: 0, animated: true });
    }, ANIMATION_TO_TOP_DELAY);
  }

  renderItem({ item, index }) {
    const { loading } = this.props;
    const NEGATIVE_TOP_MARGIN_OFFSET = Scaled.screen.width * 0.07;
    const NEGATIVE_BOTTOM_MARGIN_OFFSET = this.props.cardsIsOffset
      ? -Scaled.screen.width * 0.015
      : Scaled.screen.width * 0.05;
    const SPACE_BETWEEN = Scaled.screen.width * 0.045;
    const OUTER_MARGIN = Scaled.screen.width * 0.03;

    const marginTop = index % 2 ? 0 : NEGATIVE_TOP_MARGIN_OFFSET;
    const marginLeft = index % 2 ? SPACE_BETWEEN / 2 : OUTER_MARGIN;
    const marginRight = index % 2 ? OUTER_MARGIN : SPACE_BETWEEN / 2;
    const marginBottom = NEGATIVE_BOTTOM_MARGIN_OFFSET;

    return (
      !loading && (
        <BlurredCard
          marginTop={this.props.cardsIsOffset === true ? marginTop : 0}
          marginLeft={marginLeft}
          marginRight={marginRight}
          marginBottom={marginBottom}
          item={item}
        />
      )
    );
  }

  renderLoader() {
    const { loading, cardsIsOffset } = this.props;
    if (loading) {
      return cardsIsOffset ? <TwoColumnOffsetLoader /> : <TwoColumnLoader />;
    }
    return <View />;
  }

  renderKeyExtractor(item, index) {
    const { keyExtractor } = this.props;

    return `${keyExtractor}.${index}`;
  }

  render() {
    const { cardsIsOffset } = this.props;
    return (
      <Animated.View style={[styles.container, { top: this.props.topOffset }]}>
        <FlatList
          contentContainerStyle={[
            { marginTop: cardsIsOffset ? 20 : this.props.marginTop },
          ]}
          style={styles.flatlist}
          data={this.props.data}
          extraData={this.props}
          keyExtractor={this.renderKeyExtractor}
          ref={this.setFlatlistRef}
          refInner="scroll"
          renderItem={this.renderItem}
          numColumns={2}
          onScroll={this.props.onScroll}
          scrollEnabled={this.props.scrollEnabled}
          contentInset={this.props.contentInset}
          onEndReached={this.props.onEndReached}
          scrollsToTop={false}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
          ListEmptyComponent={
            <NoContent
              noResultsText={this.props.noResultsText}
              image={Images.failedIcon}
              marginTop={this.props.noContentMarginTop}
              loading={this.props.loading}
            />
          }
          ListHeaderComponent={this.renderLoader()}
        />
      </Animated.View>
    );
  }
}

BlurredCardList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string.isRequired),
    }).isRequired,
  ).isRequired,
  cardsIsOffset: PropTypes.bool.isRequired,
  keyExtractor: PropTypes.string.isRequired,
  refreshing: PropTypes.bool,
  noResultsText: PropTypes.string.isRequired,
  scrollEnabled: PropTypes.bool,
  onScroll: PropTypes.func,
  onEndReached: PropTypes.func,
  marginTop: PropTypes.number,
  onRefresh: PropTypes.func,
  loading: PropTypes.bool,
  contentInset: PropTypes.shape({ bottom: PropTypes.number }),
  topOffset: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  noContentMarginTop: PropTypes.number,
};

BlurredCardList.defaultProps = {
  scrollEnabled: true,
  onScroll: () => null,
  onEndReached: () => null,
  marginTop: 0,
  onRefresh: () => null,
  loading: false,
  refreshing: false,
  contentInset: { bottom: ifIphoneX(200) || 180 },
  topOffset: 0,
  noContentMarginTop: 0,
};

export default BlurredCardList;
