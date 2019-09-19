import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, RefreshControl, View, SectionList } from 'react-native';
import NotificationsHeader from './NotificationHeader';
import NoContent from '../../../../components/Base/Views/NoContent';
import NotificationItem from './NotificationItem';
import { Images } from '../../../../themes';
import styles from './styles';

const keyExtractor = item => `NotificationsList.${item.id}`;
const renderHeader = item =>
  item.section.data.length > 0 && (
    <NotificationsHeader header={item.section.title} />
  );

class NotificationsList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      scrollEnabled: true,
      totalActiveRows: 0,
    };
    this.renderItem = this.renderItem.bind(this);
    this.enableScrolling = this.enableScrolling.bind(this);
    this.disableScrolling = this.disableScrolling.bind(this);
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

  renderItem({ item, section: { title } }) {
    return (
      <NotificationItem
        item={item}
        onRightButtonsActivate={this.disableScrolling}
        onRightButtonsDeactivate={this.enableScrolling}
        avatar={this.props.avatar}
        toggleAcceptOfferModal={this.props.toggleAcceptOfferModal}
        onPress={this.props.onPress}
        isNew={title === 'New'}
      />
    );
  }

  renderNoItems() {
    if (this.props.dataLength === 0) {
      return (
        <View style={styles.noContentContainer}>
          <NoContent
            noResultsText="You have no notifications"
            image={Images.bellTabSelectedIcon}
            marginTop="50%"
            loading={this.props.loading}
          />
        </View>
      );
    }

    return <View />;
  }

  render() {
    return (
      <Animated.View
        style={[styles.outerContainer, { top: this.props.topOffset }]}
      >
        <SectionList
          onScroll={this.props.onScroll}
          sections={this.props.sectionedNotifications}
          renderItem={this.renderItem}
          renderSectionHeader={renderHeader}
          style={styles.container}
          scrollEnabled={this.state.scrollEnabled}
          extraData={this.props.loading}
          contentInset={{ bottom: 180 }}
          keyExtractor={keyExtractor}
          onEndReached={this.props.onEndReached}
          onEndReachedThreshold={0.5}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
        />
        {this.renderNoItems()}
      </Animated.View>
    );
  }
}

NotificationsList.defaultProps = {
  topOffset: 0,
};

NotificationsList.propTypes = {
  topOffset: PropTypes.shape({
    value: PropTypes.string,
  }),
  onScroll: PropTypes.func.isRequired,
  sectionedNotifications: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      data: PropTypes.arrayOf(
        PropTypes.shape({
          created_at: PropTypes.string.isRequired,
          id: PropTypes.number.isRequired,
          message: PropTypes.string.isRequired,
          type: PropTypes.string.isRequired,
          updated_at: PropTypes.string.isRequired,
          touched: PropTypes.bool.isRequired,
        }).isRequired,
      ),
    }),
  ).isRequired,
  onEndReached: PropTypes.func.isRequired,
  avatar: PropTypes.string.isRequired,
  refreshing: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  toggleAcceptOfferModal: PropTypes.func.isRequired,
  dataLength: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default NotificationsList;
