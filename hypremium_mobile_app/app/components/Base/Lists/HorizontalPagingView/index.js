import React, { PureComponent } from 'react';
import { ScrollView, Dimensions, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

class HorizontalPagingView extends PureComponent {
  constructor() {
    super();
    this.setScrollViewRef = this.setScrollViewRef.bind(this);
    this.currentIndex = 0;
  }

  setScrollViewRef(ref) {
    this.scrollView = ref;
  }

  resetPosition() {
    this.currentIndex = 0;
    this.props.updateIndex(this.currentIndex);
    this.scrollView.scrollTo({ x: 0, y: 0 });
  }

  scrollToEnd() {
    this.currentIndex = this.props.children.length;
    this.props.updateIndex(this.currentIndex);
    this.scrollView.scrollToEnd();
  }

  scrollToNext() {
    if (this.currentIndex === this.props.children.length) return;
    this.currentIndex = this.currentIndex + 1;
    this.props.updateIndex(this.currentIndex);
    const x = this.currentIndex * SCREEN_WIDTH;
    this.scrollView.scrollTo({ x, y: 0 });
  }

  scrollToPrev() {
    if (this.currentIndex === 0) return;
    this.currentIndex = this.currentIndex - 1;
    this.props.updateIndex(this.currentIndex);
    const x = this.currentIndex * SCREEN_WIDTH;
    this.scrollView.scrollTo({ x, y: 0 });
  }

  render() {
    return (
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="always"
        decelerationRate={0}
        style={styles.mainContainer}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        ref={this.setScrollViewRef}
      >
        {this.props.children.map(item => (
          <View style={this.props.style}>{item}</View>
        ))}
      </ScrollView>
    );
  }
}

HorizontalPagingView.propTypes = {
  children: PropTypes.arrayOf(PropTypes.element).isRequired,
  updateIndex: PropTypes.func.isRequired,
  style: PropTypes.objectOf(
    PropTypes.oneOfType(PropTypes.number, PropTypes.string),
  ),
};
HorizontalPagingView.defaultProps = {
  style: {},
};

export default HorizontalPagingView;
