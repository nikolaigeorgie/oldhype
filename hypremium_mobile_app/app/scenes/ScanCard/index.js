import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Image, LayoutAnimation } from 'react-native';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import { CardIOView, CardIOUtilities } from 'react-native-awesome-card-io';
import { creditCardScanned } from '../../redux/Cards/actions';
import Scaled from '../../themes/Scaled';
import { normalAnimation } from '../../lib/utils/AnimationUtils';
import { Colors, Images } from '../../themes';
import styles from './styles';

class ScanCard extends PureComponent {
  constructor(props) {
    super(props);
    this.state = { top: Scaled.screen.height };
    this.didScanCard = this.didScanCard.bind(this);
    this.closeScreen = this.closeScreen.bind(this);
    Navigation.events().bindComponent(this);
  }

  componentWillMount() {
    CardIOUtilities.preload();
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(normalAnimation);
  }

  componentWillUnmount() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
  }

  componentDidAppear() {
    this.setState({ top: 0 });
  }

  closeScreen() {
    this.setState({ top: Scaled.screen.height });
    setTimeout(() => {
      Navigation.dismissOverlay(this.props.componentId);
    }, 300);
  }

  didScanCard({ cardNumber }) {
    this.props.dispatch(creditCardScanned(cardNumber));
    this.closeScreen();
  }

  render() {
    return (
      <View
        style={[
          styles.container,
          {
            top: this.state.top,
          },
        ]}
      >
        <TouchableOpacity style={styles.closeButton} onPress={this.closeScreen}>
          <Image source={Images.circleClose} style={styles.closeImage} />
        </TouchableOpacity>
        <CardIOView
          didScanCard={this.didScanCard}
          style={styles.cardIOView}
          hideCardIOLogo
          scanInstructions=""
          guideColor={Colors.black}
        />
      </View>
    );
  }
}

ScanCard.propTypes = {
  componentId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(ScanCard);
