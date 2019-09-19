import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import styles from './styles';
import { Images } from '../../../themes';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import FavoritesList from '../../../components/Base/Lists/FavoritesList';

class ProfileFavoritesScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isGridView: false,
    };
    this.toggleGridView = this.toggleGridView.bind(this);
    this.renderGridButton = this.renderGridButton.bind(this);
  }

  componentDidMount() {
    trackScreenView('ProfileFavoritesScreen');
  }

  toggleGridView() {
    this.setState({ isGridView: !this.state.isGridView });
  }

  renderGridButton() {
    return this.state.isGridView ? Images.gridSingle : Images.gridCascade;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Favorites"
          hasShadow
          componentId={this.props.componentId}
          handleRightButtonPress={this.toggleGridView}
          hasRightIcon
          rightIcon={this.renderGridButton()}
        />
        <FavoritesList
          componentId={this.props.componentId}
          isGridView={this.state.isGridView}
        />
      </View>
    );
  }
}

ProfileFavoritesScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default ProfileFavoritesScreen;
