import React, { Component } from 'react';
import { FlatList } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import FAQListItem from '../../ListItems/FAQListItem';

class FAQList extends Component {
  render() {
    return (
      <FlatList
        data={this.props.faqEntries}
        renderItem={({ item, index }) => (
          <FAQListItem index={index} item={item} />
        )}
        keyExtractor={item => item.id}
      />
    );
  }
}

FAQList.propTypes = {
  faqEntries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      attributes: PropTypes.shape({
        question: PropTypes.string.isRequired,
        answer: PropTypes.string.isRequired,
      }),
    }).isRequired,
  ).isRequired,
};

const mapStateToProps = state => ({
  faqEntries: state.static.snippets.faq,
});

export default connect(
  mapStateToProps,
  undefined,
)(FAQList);
