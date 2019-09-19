import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import OffersListItem from '../../../ListItems/DEPRECATEDOffersListItem';
import AnimatedGridList from '../../AnimatedGridList';
import styles from './styles';
import NoContent from '../../../Views/NoContent';

const renderOffers = (data, animatedValue) =>
  data.map((item, index) => (
    <OffersListItem
      item={item}
      key={`OffersCard${index}`}
      index={index}
      animatedValue={animatedValue}
    />
  ));

class OffersListView extends PureComponent {
  constructor(props) {
    super(props);
    this.registerListRef = this.registerListRef.bind(this);
  }
  componentDidMount() {
    if (this.props.data.length === 1) {
      this.offerList.resetScrollPosition();
    }
  }

  registerListRef(ref) {
    this.offerList = ref;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <AnimatedGridList
          isOffersPage
          isListingsSearchPage
          data={this.props.data}
          dataLength={this.props.data.length}
          ref={this.registerListRef}
          loading={false}
          centerContent={false}
          isMounted
          renderItem={renderOffers}
          decelerationRate={0}
          // TODO have design create a loader for this section?
          emptyContainer={
            <NoContent
              noResultsText="No offers available"
              image={Images.xIcon}
            />
          }
        />
      </View>
    );
  }
}

OffersListView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      product_id: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
};

export default OffersListView;
