import React, { Component } from 'react';
import { View, SectionList } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import CreditCardListItem from '../../../ListItems/CreditCardListItem/index';
import CreditCardListHeader from './CreditCardListHeader/index';
import AddNewCard from '../../AddPaymentModal/AddNewCard/index';
import CustomNavBar from '../../../NavBars/CustomNavBar/index';
import AddAccountButton from '../../../Buttons/AddAccountButton/index';
import BottomPanel from '../../BottomPanel/index';
import Images from '../../../../../themes/Images';
import styles from './styles';
import AddBankAccountModal from '../../AddBankAccountModal/index';
import { refreshPayoutOptions } from '../../../../../redux/User/SellerProfiles/actions';

const FOOTERS = [{ title: 'Add debit card' }, { title: 'Add bank account' }];

class CreditCardListSection extends Component {
  constructor(props) {
    super(props);
    const {
      debit_cards: debitCards,
      bank_accounts: bankAccounts,
    } = props.payoutOptions;
    const reversedCards = debitCards.slice().reverse();
    const reversedBankAccounts = bankAccounts.slice().reverse();
    this.HEADERS = [
      {
        title: 'Instant',
        fees: `${props.creditCardDepositFee}% Fee`,
        description: 'Typically within Minutes',
      },
      {
        title: 'Standard',
        fees: `$${props.bankFee} Fee`,
        description: '1 to 3 Business Days',
      },
    ];
    this.state = {
      addCardModalIsVisible: false,
      addBankAccountModalIsVisible: false,
      cards: reversedCards,
      bankAccounts: reversedBankAccounts,
      loading: false,
    };

    this.renderCreditCardListItem = this.renderCreditCardListItem.bind(this);
    this.renderSectionFooter = this.renderSectionFooter.bind(this);
    this.toggleModalVisibility = this.toggleModalVisibility.bind(this);
    this.renderAddCardModal = this.renderAddCardModal.bind(this);
    this.handleAdd = this.handleAdd.bind(this);
  }

  toggleModalVisibility(modal) {
    this.setState({ [modal]: !this.state[modal] });
  }

  async handleAdd(payoutType) {
    if (this.state.loading) return;
    await this.setState({ loading: true });
    this.toggleModalVisibility(
      payoutType === 'cards'
        ? 'addCardModalIsVisible'
        : 'addBankAccountModalIsVisible',
    );

    await this.props.dispatch(refreshPayoutOptions(this.props.sellerId));

    const {
      debit_cards: cards,
      bank_accounts: bankAccounts,
    } = this.props.payoutOptions;

    this.setState({
      [payoutType]:
        payoutType === 'cards'
          ? [...this.state.cards, cards[0]]
          : [...this.state.bankAccounts, bankAccounts[0]],
    });

    await this.setState({ loading: false });
    this.props.payoutUpdateSuccess();
  }

  renderCreditCardListItem(item, index, section) {
    const { externalAccountId } = this.props.selectedCard;
    const { onCardPress } = this.props;

    return (
      <CreditCardListItem
        item={item}
        index={index}
        onCardPress={onCardPress}
        isSelected={externalAccountId === item.external_account_id}
        isInstantPayout={section.header.title === 'Instant'}
      />
    );
  }

  renderSectionFooter(footer, section) {
    const isAddCardFooter = section.header.title === 'Instant';
    return (
      <AddAccountButton
        title={footer.title}
        onCardPress={
          isAddCardFooter
            ? () => this.toggleModalVisibility('addCardModalIsVisible')
            : () => this.toggleModalVisibility('addBankAccountModalIsVisible')
        }
      />
    );
  }

  renderNavBar() {
    return (
      <View style={styles.navBarContainer}>
        <CustomNavBar
          title="SELECT CARD / BANK"
          onPressLeft={this.props.navBarOnPressLeft}
          leftImage={Images.closeIcon}
          leftImageHeight={14}
          top={0}
          leftImageWidth={14}
          titleStyle={styles.titleStyle}
        />
      </View>
    );
  }

  renderAddCardModal() {
    return (
      <BottomPanel
        modalVisibility={this.state.addCardModalIsVisible}
        modalHeight="85%"
        closeModal={() => this.toggleModalVisibility('addCardModalIsVisible')}
      >
        <AddNewCard
          isSellerPayout
          isSellerBankCard
          onPressSubmit={() => this.handleAdd('cards')}
        />
      </BottomPanel>
    );
  }

  renderAddBankModal() {
    return (
      <BottomPanel
        modalVisibility={this.state.addBankAccountModalIsVisible}
        modalHeight="85%"
        closeModal={() =>
          this.toggleModalVisibility('addBankAccountModalIsVisible')
        }
      >
        <AddBankAccountModal
          onPressSubmit={() => this.handleAdd('bankAccounts')}
        />
      </BottomPanel>
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SectionList
          ListHeaderComponent={this.renderNavBar()}
          renderSectionHeader={({ section: { header } }) => (
            <CreditCardListHeader header={header} />
          )}
          renderSectionFooter={({ section: { footer }, section }) =>
            this.renderSectionFooter(footer, section)
          }
          renderItem={({ item, index, section }) =>
            this.renderCreditCardListItem(item, index, section)
          }
          sections={[
            {
              header: this.HEADERS[0],
              footer: FOOTERS[0],
              data: this.state.cards,
            },
            {
              header: this.HEADERS[1],
              footer: FOOTERS[1],
              data: this.state.bankAccounts,
            },
          ]}
          keyExtractor={(item, index) => item + index}
          stickySectionHeadersEnabled={false}
        />
        {this.renderAddCardModal()}
        {this.renderAddBankModal()}
      </View>
    );
  }
}

CreditCardListSection.propTypes = {
  bankFee: PropTypes.number.isRequired,
  creditCardDepositFee: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  navBarOnPressLeft: PropTypes.func.isRequired,
  onCardPress: PropTypes.func.isRequired,
  selectedCard: PropTypes.shape({
    lastFour: PropTypes.string.isRequired,
    brand: PropTypes.string.isRequired,
    externalAccountId: PropTypes.string.isRequired,
    isInstantPayout: PropTypes.bool.isRequired,
  }).isRequired,
  payoutOptions: PropTypes.shape({
    bank_accounts: PropTypes.arrayOf(
      PropTypes.shape({
        external_account_id: PropTypes.string.isRequired,
        last_four: PropTypes.string.isRequired,
        brand: PropTypes.string.isRequired,
        is_default: PropTypes.bool.isRequired,
      }).isRequired,
    ),
    debit_cards: PropTypes.arrayOf(
      PropTypes.shape({
        external_account_id: PropTypes.string.isRequired,
        last_four: PropTypes.string.isRequired,
        brand: PropTypes.string.isRequired,
        is_default: PropTypes.bool.isRequired,
      }).isRequired,
    ),
  }).isRequired,
  sellerId: PropTypes.number.isRequired,
  payoutUpdateSuccess: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  bankFee: state.static.snippets.fees.stripeDepositBankFlatFee / 100,
  creditCardDepositFee:
    state.static.snippets.fees.stripeDepositCardPercentFee * 100,
  payoutOptions: state.user.sellerProfile.misc.payoutOptions.data,
  sellerId: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CreditCardListSection);
