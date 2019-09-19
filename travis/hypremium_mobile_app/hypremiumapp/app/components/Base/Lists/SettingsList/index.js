import React, { PureComponent } from 'react';
import { SectionList, View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SettingsListItem from '../../ListItems/SettingsListItem';
import SettingsListHeader from '../../ListItems/SettingsListHeader';
import LogoutButton from '../../Buttons/LogoutButton';
import { Scaled } from '../../../../themes';
import SettingsListItemToggle from '../../ListItems/SettingsListItemToggle';

const keyGenerator = (item, index) => item + index;

/*
 * This list can have an optional footer, right now takes boolean for Logout.
 * It also has two options for list item, one that takes in an action, another that toggles
 * Takes a bool for isToggleItem
 * e.g. toggling notifications on and off.
 */

class SettingsList extends PureComponent {
  constructor(props) {
    super(props);

    this.renderListItem = this.renderListItem.bind(this);
  }

  renderListItem(item) {
    if (this.props.isToggleItem) {
      return (
        <SettingsListItemToggle
          item={item.item}
          handleOnPress={this.props.handleOnPress}
        />
      );
    }

    return <SettingsListItem item={item.item} />;
  }

  render() {
    return (
      <SectionList
        ListHeaderComponent={
          <View style={{ ...Scaled.settingsNavBarHeight }} /> // Padding for ClearHeader
        }
        renderSectionHeader={({ section: { header } }) => (
          <SettingsListHeader item={header} />
        )}
        renderItem={this.renderListItem}
        sections={[
          { header: this.props.headers[0], data: this.props.data[0] },
          { header: this.props.headers[1], data: this.props.data[1] },
        ]}
        keyExtractor={keyGenerator}
        ListFooterComponent={this.props.showLogoutButton && <LogoutButton />}
      />
    );
  }
}

SettingsList.propTypes = {
  headers: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      image: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  data: PropTypes.arrayOf(
    PropTypes.arrayOf(
      PropTypes.shape({
        action: PropTypes.func.isRequired,
        title: PropTypes.string.isRequired,
      }).isRequired,
    ).isRequired,
  ).isRequired,
  showLogoutButton: PropTypes.bool,
  isToggleItem: PropTypes.bool,
  handleOnPress: PropTypes.func,
};

SettingsList.defaultProps = {
  showLogoutButton: false,
  isToggleItem: false,
  handleOnPress: () => {},
};

const mapStateToProps = state => ({
  profileImage: state.user.data.avatar,
});

export default connect(
  mapStateToProps,
  null,
)(SettingsList);
