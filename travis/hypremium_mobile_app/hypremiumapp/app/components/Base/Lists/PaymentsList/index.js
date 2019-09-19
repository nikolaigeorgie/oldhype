import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Animated, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
import BorderedButton from '../../Buttons/BorderedButton/index';
import PaymentCard from '../../ListItems/PaymentCard/index';
import { refreshCreditCards } from '../../../../redux/User/Data/actions';
import NoResults from '../../../NoResults/index';
import Fade from '../../../Base/Fade';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader';
import styles from './styles';

class PaymentList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
      finishedLoading: false,
    };
  }

  // TODO verify if this is still necessary for other components
  componentDidMount() {
    this.refreshCreditCards();
  }

  async refreshCreditCards() {
    const { uuid, dispatch } = this.props;
    this.setState({ loading: true, finishedLoading: false });
    await dispatch(refreshCreditCards(uuid));
    this.setState({ loading: false }, () => {
      this.setState({ finishedLoading: true });
    });
  }

  renderCard(card) {
    return (
      <PaymentCard
        brand={card.brand}
        lastFour={card.last_four}
        cardToken={card.card_id}
        expMonth={card.expiration_month}
        expYear={card.expiration_year}
        fullName={this.props.fullName}
        onPress={this.props.selectCard}
      />
    );
  }

  renderCardsList() {
    if (this.state.loading) {
      return (
        <View style={styles.loader}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }

    if (this.props.userPaymentSources.length === 0) {
      return (
        <Fade visible={this.state.finishedLoading} speed={500}>
          <View style={styles.noCardsContainer}>
            <NoResults noResultsText="No Payment Sources. Please add one." />
          </View>
        </Fade>
      );
    }

    return (
      <View style={styles.cardContainer}>
        <Fade visible={this.state.finishedLoading} speed={500}>
          <FlatList
            data={this.props.userPaymentSources}
            keyExtractor={item => `creditCardList.${item.card_id}`}
            contentContainerStyle={styles.cardListContentContainer}
            renderItem={item => this.renderCard(item.item)}
          />
        </Fade>
      </View>
    );
  }

  render() {
    return (
      <Animated.View
        style={[
          {
            left: this.props.offset,
          },
          styles.container,
        ]}
      >
        <LinearGradient
          colors={['rgba(250,250,250,0)', 'rgba(216,216,216,0.8)']}
          style={styles.lineSeparator}
        />
        <View style={styles.paymentContainer}>{this.renderCardsList()}</View>
        {!this.props.isSellerPayout && (
          <View style={styles.bottomContainer}>
            <BorderedButton
              buttonStyle={styles.buttonStyle}
              textStyle={styles.buttonText}
              title="ADD A NEW CARD"
              onPress={this.props.animateToAddPayment}
            />
          </View>
        )}
      </Animated.View>
    );
  }
}

PaymentList.propTypes = {
  isSellerPayout: PropTypes.bool,
  selectCard: PropTypes.func.isRequired,
  offset: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  animateToAddPayment: PropTypes.func.isRequired,
  fullName: PropTypes.string.isRequired,
  userPaymentSources: PropTypes.arrayOf(
    PropTypes.shape({
      brand: PropTypes.string.isRequired,
      last_four: PropTypes.string.isRequired,
      card_id: PropTypes.string.isRequired,
      expiration_month: PropTypes.number.isRequired,
      expiration_year: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

PaymentList.defaultProps = {
  isSellerPayout: false,
};

const mapStateToProps = state => ({
  userPaymentSources: state.user.data.creditCards.data,
  uuid: state.user.data.uuid,
  fullName: state.user.data.fullName,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PaymentList);
