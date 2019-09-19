import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import CustomNavBar from '../../../components/Base/NavBars/CustomNavBar';
import ShowAllHeader from './ShowAllHeader';
import { Images, Scaled } from '../../../themes';
import GeneralFlatList from '../../../components/Base/Lists/GeneralFlatList';
import NewProductsListItem from '../../../components/Base/ListItems/NewProductsListItem';
import ClearHeader from '../../../components/ClearHeader';

const keyExtractor = (item, index) => `ShowAllList.${index}`;

const renderItem = item => <NewProductsListItem item={item.item} />;

class ShowAllScreenView extends PureComponent {
  render() {
    return (
      <View>
        <ClearHeader showDivider>
          <CustomNavBar
            top={0}
            title=""
            marginTop={Scaled.navBarOffset}
            isHeaderLogo
            leftImage={Images.backArrowIcon}
            onPressLeft={this.props.onPressLeft}
          />
          <ShowAllHeader
            headerText={this.props.headerText}
            totalAddedProducts={this.props.totalAddedProducts}
            applyFilter={this.props.applyFilter}
          />
        </ClearHeader>
        <GeneralFlatList
          data={this.props.data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          topOffset={this.props.listTopOffset}
          onScroll={this.props.onScroll}
        />
      </View>
    );
  }
}

ShowAllScreenView.propTypes = {
  onPressLeft: PropTypes.func.isRequired,
  data: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ).isRequired,
  onScroll: PropTypes.func.isRequired,
  listTopOffset: PropTypes.shape({ value: PropTypes.number }).isRequired,
  headerText: PropTypes.string.isRequired,
  totalAddedProducts: PropTypes.string.isRequired,
  applyFilter: PropTypes.func.isRequired,
};

export default ShowAllScreenView;
