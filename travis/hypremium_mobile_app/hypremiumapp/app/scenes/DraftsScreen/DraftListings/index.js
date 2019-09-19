import React, { Component } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import DraftRowView from './DraftRowView';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import { Images, Scaled } from '../../../themes';
import styles from './styles';
import ClearHeader from '../../../components/ClearHeader';
import NoContent from '../../../components/Base/Views/NoContent';

const BOTTOM_INSET = Scaled.screen.width / 2.6;

class DraftListings extends Component {
  constructor(props) {
    super(props);
    this.state = {
      scrollEnabled: true,
      totalActiveRows: 0,
    };
    this.renderItem = this.renderItem.bind(this);
    this.backArrowPressed = this.backArrowPressed.bind(this);
    this.enableScrolling = this.enableScrolling.bind(this);
    this.disableScrolling = this.disableScrolling.bind(this);
  }

  backArrowPressed() {
    const { accessedFromProfile, accessedFromProduct } = this.props;
    if (accessedFromProfile) {
      NavigationActions.popTo('profileListings');
      NavigationActions.refresh({
        refreshData: true,
        props: this.props,
      });
    } else if (accessedFromProduct) {
      NavigationActions.popTo('store');
    } else {
      NavigationActions.popTo('listingFunnel');
      NavigationActions.refresh({ clearSearchText: true });
    }
  }

  enableScrolling() {
    this.setState({ totalActiveRows: this.state.totalActiveRows - 1 }, () => {
      if (this.state.totalActiveRows > 0) return;
      this.setState({ scrollEnabled: true });
    });
  }

  disableScrolling() {
    this.setState({
      totalActiveRows: this.state.totalActiveRows + 1,
      scrollEnabled: false,
    });
  }
  renderItem({ item }) {
    return (
      <DraftRowView
        item={item}
        onRightButtonsDeactivate={this.enableScrolling}
        onRightButtonsActivate={this.disableScrolling}
        accessedFromProduct={this.props.accessedFromProduct}
        accessedFromProfile={this.props.accessedFromProfile}
      />
    );
  }

  render() {
    const { drafts } = this.props;

    return (
      <View style={{ flex: 1 }}>
        <ClearHeader topOffset={Scaled.navBarOffset}>
          <SettingsCustomNavBar
            title="Drafts"
            top={0}
            isWhite={false}
            leftImage={Images.backArrowIcon}
            onPressLeft={this.backArrowPressed}
          />
        </ClearHeader>
        <FlatList
          style={styles.container}
          renderItem={this.renderItem}
          contentContainerStyle={styles.contentContainer}
          contentInset={{ bottom: BOTTOM_INSET }}
          data={drafts}
          keyExtractor={item => `DraftsList.${item.id}`}
          scrollEnabled={this.state.scrollEnabled}
          ListEmptyComponent={
            <NoContent
              noResultsText="No drafts created"
              image={Images.redXIcon}
              marginTop={Scaled.screen.width * 0.5}
              loading={this.props.loading}
            />
          }
        />
      </View>
    );
  }
}

DraftListings.propTypes = {
  drafts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      product: PropTypes.shape({
        name: PropTypes.string,
        photos: PropTypes.arrayOf(PropTypes.string),
      }),
      size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      asking_price: PropTypes.number,
    }),
  ).isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  accessedFromProduct: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default DraftListings;
