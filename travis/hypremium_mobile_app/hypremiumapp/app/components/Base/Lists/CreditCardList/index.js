import React, { Component } from 'react';
import { FlatList } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import CreditCardListItem from '../../ListItems/CreditCardListItem';
import { refreshCreditCards } from '../../../../redux/User/Data/actions';
import styles from './styles';

/*
 * Simple credit card list for buyer payment methods, with logo, title, last 4, and checkmark
 */

class CreditCardList extends Component {
  constructor(props) {
    super(props);

    this.renderItem = this.renderItem.bind(this);
    this.onCardPress = this.onCardPress.bind(this);
  }

  componentDidMount() {
    const { dispatch, uuid, creditCards } = this.props;
    if (creditCards && creditCards.data.length === 0) {
      dispatch(refreshCreditCards(uuid));
    }
  }

  componentWillUnmount() {
    this.props.dispatch(refreshCreditCards(this.props.uuid));
  }

  onCardPress(item) {
    this.props.onCardPress(item);
  }

  renderItem(item, index) {
    return (
      <CreditCardListItem
        item={item}
        index={index}
        onCardPress={this.onCardPress}
        isCustomer
        isInstantPayout={false} // Useless param, set to false, used for seller payouts
        isSelected={item.is_default}
      />
    );
  }

  render() {
    return (
      <FlatList
        scrollEnabled={false}
        contentContainerStyle={styles.contentContainer}
        style={styles.mainContainer}
        data={this.props.creditCards.data}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item, index) => `CreditCardList.${index}`}
      />
    );
  }
}

CreditCardList.propTypes = {
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  creditCards: PropTypes.shape({
    data: PropTypes.arrayOf(
      PropTypes.shape({
        last_four: PropTypes.string.isRequired,
        brand: PropTypes.string.isRequired,
        card_id: PropTypes.string.isRequired,
        is_default: PropTypes.bool.isRequired,
      }),
    ).isRequired,
  }).isRequired,
  onCardPress: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  creditCards: state.user.data.creditCards,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CreditCardList);
