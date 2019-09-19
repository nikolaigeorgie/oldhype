import React, { PureComponent } from 'react';
import { Text, TouchableOpacity, Animated, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images } from '../../../../../themes';

class FAQListItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.showAnswer}
        style={styles.mainContainer}
      >
        <Animated.View
          style={[
            styles.faqCard,
            { overflow: 'hidden', height: this.props.animatedHeight },
          ]}
        >
          {!this.props.closed && (
            <Image source={Images.xIcon} style={styles.closeImage} />
          )}
          <View style={styles.questionContainer}>
            <Text style={styles.question}>
              {this.props.item.attributes.question}
            </Text>
          </View>
          <View ref={this.props.index} style={{ flex: 1 }}>
            <Text style={styles.answer}>
              {this.props.item.attributes.answer}
            </Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    );
  }
}

FAQListItemView.propTypes = {
  animatedHeight: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  closed: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    attributes: PropTypes.shape({
      question: PropTypes.string,
      answer: PropTypes.string,
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  showAnswer: PropTypes.func.isRequired,
};

export default FAQListItemView;
