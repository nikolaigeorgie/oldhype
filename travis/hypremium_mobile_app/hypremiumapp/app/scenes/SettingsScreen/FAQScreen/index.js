import React, { PureComponent } from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import FAQList from '../../../components/Base/Lists/FAQList';
import { refreshFAQ } from '../../../redux/Static/Snippets/actions';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import SettingsListHeader from '../../../components/Base/ListItems/SettingsListHeader';
import { Scaled, Images } from '../../../themes';
import styles from './styles';
import { reportError } from '../../../redux/Errors/actions';
import SpinningCircleLoader from '../../../components/Lottie/SpinningCircleLoader';

const CLOSE_STACK_DELAY = 500;

class FAQScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
    };
    this.fetchFAQ = this.fetchFAQ.bind(this);
  }

  async componentDidMount() {
    setTimeout(this.fetchFAQ, CLOSE_STACK_DELAY);
  }
  async fetchFAQ() {
    try {
      await this.props.dispatch(refreshFAQ());
    } catch (err) {
      await this.props.dispatch(reportError(err));
    }
    this.setState({ loading: false });
  }

  render() {
    if (this.state.loading) {
      return <SpinningCircleLoader isDark isFullScreen />;
    }
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar headerText="FAQ" />
        <ScrollView>
          <SettingsListHeader
            marginTop={Scaled.settingsNavBarHeight.height}
            item={{ title: 'Help Center', image: Images.infoOutlineIcon }}
          />
          <FAQList />
        </ScrollView>
      </View>
    );
  }
}

FAQScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(FAQScreen);
