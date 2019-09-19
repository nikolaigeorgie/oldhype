import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Animated } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';
import styles from './styles';

class OnboardingTextScroll extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Animated.ScrollView
          style={styles.scrollView}
          horizontal
          pagingEnabled
          scrollEventThrottle={16}
          onScroll={this.props.onScroll}
          showsHorizontalScrollIndicator={false}
        >
          <View style={styles.cardContainer}>
            <Text style={styles.headerText}>SIMPLE</Text>
            <Text style={styles.descriptionText}>
              Easily buy and sell your favorite
              {'\n'} clothing all at your fingertips
            </Text>
          </View>
          <View style={styles.cardContainer}>
            <Text style={styles.headerText}>SAFE</Text>
            <Text style={styles.descriptionText}>
              Browse our online platform with
              {'\n'}
              confidence through safe and secure
              {'\n'}
              transations
            </Text>
          </View>

          <View style={styles.cardContainer}>
            <Text style={styles.headerText}>EXCLUSIVE</Text>
            <Text style={styles.descriptionText}>
              Gain access to limited items and
              {'\n'}
              special releases.
            </Text>
          </View>
          <View style={styles.cardContainer}>
            <Text style={styles.headerText}>BUY AND SELL</Text>
            <Text style={styles.descriptionText}>
              Purchase or sell high quality products
              {'\n'}
              on our online marketplace.
            </Text>
            <View style={styles.buttonContainer}>
              <WhiteButton
                text="GET STARTED"
                onPress={NavigationActions.launchScreen}
              />
            </View>
          </View>
        </Animated.ScrollView>
      </View>
    );
  }
}

OnboardingTextScroll.propTypes = {
  onScroll: PropTypes.func.isRequired,
};

export default OnboardingTextScroll;
