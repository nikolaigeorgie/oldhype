import React, { Component } from 'react';
import { FlatList, View } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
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
    const {
      accessedFromProfile,
      accessedFromProduct,
      accessedFromCarousal,
    } = this.props;

    if (accessedFromCarousal) {
      Navigation.pop(this.props.componentId, {
        passProps: { refreshData: true, pops: this.props },
      });
    } else if (accessedFromProfile) {
      Navigation.popToRoot(this.props.componentId, {
        passProps: { refreshData: true, pops: this.props },
      });
    } else if (accessedFromProduct) {
      Navigation.popToRoot(this.props.componentId);
    } else {
      Navigation.popToRoot(this.props.componentId, {
        passProps: { clearSearchText: true },
      });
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
        isDraft={this.props.isDraft}
        listingDetailsInProfile={this.props.listingDetailsInProfile}
        onRightButtonsDeactivate={this.enableScrolling}
        onRightButtonsActivate={this.disableScrolling}
        componentId={this.props.componentId}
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
            topOffset={0}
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

DraftListings.defaultProps = {
  listingDetailsInProfile: '',
  isDraft: false,
};

DraftListings.propTypes = {
  isDraft: PropTypes.bool,
  listingDetailsInProfile: PropTypes.string,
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
  accessedFromCarousal: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default DraftListings;
