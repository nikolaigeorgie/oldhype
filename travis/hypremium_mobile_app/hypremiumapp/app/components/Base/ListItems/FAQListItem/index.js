import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Animated } from 'react-native';
import FAQListItemView from './Views';

class FAQListItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      animatedHeight: new Animated.Value(60),
      closed: true,
    };

    this.showAnswer = this.showAnswer.bind(this);
    this.createRef = this.createRef.bind(this);
  }

  createRef(ref) {
    this.FAQListItemRef = ref;
  }

  showAnswer() {
    if (this.state.closed) {
      this.setState({ closed: false });
      this.FAQListItemRef.refs[this.props.index].measure(
        (fx, fy, width, height) => {
          Animated.spring(this.state.animatedHeight, {
            toValue: height + 250,
          }).start();
        },
      );
    } else {
      this.setState({ closed: true });
      Animated.spring(this.state.animatedHeight, {
        toValue: 60,
      }).start();
    }
  }

  render() {
    return (
      <FAQListItemView
        ref={this.createRef}
        item={this.props.item}
        index={this.props.index}
        animatedHeight={this.state.animatedHeight}
        closed={this.state.closed}
        showAnswer={this.showAnswer}
      />
    );
  }
}

FAQListItem.propTypes = {
  item: PropTypes.shape({
    attributes: PropTypes.shape({
      question: PropTypes.string,
      answer: PropTypes.string,
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default FAQListItem;
