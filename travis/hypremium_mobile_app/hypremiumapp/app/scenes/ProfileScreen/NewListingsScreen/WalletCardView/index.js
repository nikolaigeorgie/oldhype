import React, { PureComponent } from 'react';
import { Animated, LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import WalletCard from './WalletCard';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const startingHeight = 30;
const startingFlex = [1, 1, 1, 1];
const startingOpacity = [1, 1, 1, 1];
const expandedHeight = 90;

const firstCardMargins = [0, 0, 0, 0];
const firstCardFlex = [5.5, 1, 1, 1];
const firstCardOpacity = [0.8, 1, 1, 1];
const firstCardFullView = [10, 0, 0, 0];

const secondCardMargins = [10, 0, 0, 0];
const secondCardFlex = [1.3, 7, 1.3, 1.3];
const secondCardOpacity = [1, 0.8, 1, 1];
const secondCardFullView = [0, 10, 0, 0];

const thirdCardMargins = [20, 12, 0, 0];
const thirdCardFlex = [0.8, 0.8, 4.8, 0.8];
const thirdCardOpacity = [1, 1, 0.8, 1];
const thirdCardFullView = [0, 0.5, 10, 0];

const fourthCardMargins = [30, 20, 10, 0];
const fourthCardFlex = [0.7, 0.7, 0.8, 9.5];
const fourthCardOpacity = [1, 1, 1, 0.8];
const fourthCardFullView = [0.3, 0.3, 0.5, 10];

const SHOW_CARD_DAMPING = 15;
const SHOW_CARD_ANIMATION_SPEED = 100;
const SHOW_ALL_DURATION = 5;

const MY_LISTINGS = 0;
const REQUIRES_ATTENTION = 1;
const IN_TRANSIT = 2;
const COMPLETED = 3;

const ANIMATION_FOR = {
  0: firstCardFullView,
  1: secondCardFullView,
  2: thirdCardFullView,
  3: fourthCardFullView,
};

const ORIGINAL_ANIMATION_FOR = {
  0: firstCardFlex,
  1: secondCardFlex,
  2: thirdCardFlex,
  3: fourthCardFlex,
};

class WalletCardView extends PureComponent {
  static returnAnimationForIndex(index) {
    return ANIMATION_FOR[index];
  }

  static returnOriginalAnimationForIndex(index) {
    return ORIGINAL_ANIMATION_FOR[index];
  }

  constructor(props) {
    super(props);

    this.containerHeight = new Animated.Value(30);
    this.marginHorizontal = [
      new Animated.Value(0),
      new Animated.Value(0),
      new Animated.Value(0),
      new Animated.Value(0),
    ];
    this.flex = [
      new Animated.Value(1),
      new Animated.Value(1),
      new Animated.Value(1),
      new Animated.Value(1),
    ];
    this.opacity = [
      new Animated.Value(1),
      new Animated.Value(1),
      new Animated.Value(1),
      new Animated.Value(1),
    ];

    this.isOpen = false;
    this.isAnimating = false;
    this.cardIndexInView = -1;
    this.endAnimation = this.endAnimation.bind(this);
    this.showCard = this.showCard.bind(this);
  }

  componentWillUpdate() {
    return LayoutAnimation.configureNext(springAnimation);
  }

  moveAllCards(index, isDown) {
    const animateUpValue = WalletCardView.returnAnimationForIndex(index);
    const animateDownValue = WalletCardView.returnOriginalAnimationForIndex(
      index,
    );
    if (animateUpValue === null || animateDownValue === null) return;
    if (this.isAnimating === true) return;
    this.isAnimating = true;

    if (!isDown) {
      Animated.parallel([
        Animated.spring(this.flex[MY_LISTINGS], {
          toValue: animateUpValue[MY_LISTINGS],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.flex[REQUIRES_ATTENTION], {
          toValue: animateUpValue[REQUIRES_ATTENTION],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.flex[IN_TRANSIT], {
          toValue: animateUpValue[IN_TRANSIT],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.flex[COMPLETED], {
          toValue: animateUpValue[COMPLETED],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),
      ]).start(this.endAnimation);
    } else {
      Animated.parallel([
        Animated.spring(this.flex[MY_LISTINGS], {
          toValue: animateDownValue[MY_LISTINGS],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.flex[REQUIRES_ATTENTION], {
          toValue: animateDownValue[REQUIRES_ATTENTION],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),

        Animated.spring(this.flex[IN_TRANSIT], {
          toValue: animateDownValue[IN_TRANSIT],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),
        Animated.spring(this.flex[COMPLETED], {
          toValue: animateDownValue[COMPLETED],
          duration: SHOW_ALL_DURATION,
          useAnimatedDriver: true,
        }),
      ]).start(this.endAnimation);
    }
  }

  endAnimation() {
    this.isAnimating = false;
    this.props.walletCardIsAnimatingToggle();
  }

  updateCardIndex(index) {
    if (this.isOpen && index === 0 && this.cardIndexInView === 0) {
      this.isOpen = false;
    } else {
      this.isOpen = true;
    }

    if (this.cardIndexInView === 1 && index === 1) {
      this.cardIndexInView = index - 1;
    } else if (this.cardIndexInView === 2 && index === 2) {
      this.cardIndexInView = index - 1;
    } else if (this.cardIndexInView === 3 && index === 3) {
      this.cardIndexInView = index - 1;
    } else if (this.cardIndexInView === 0 && index === 0) {
      this.cardIndexInView = index - 1;
    } else {
      this.cardIndexInView = index;
    }
  }

  showCard(height, margins, flex, index, opacity) {
    let finalHeight = -1;
    let updatedFlex = flex;
    let updatedOpacity = opacity;
    let updatedMargins = margins;

    if (this.isOpen && index === 0 && this.cardIndexInView === 0) {
      finalHeight = startingHeight;
      updatedFlex = startingFlex;
      updatedOpacity = startingOpacity;
      this.isOpen = false;
    } else {
      finalHeight = expandedHeight;
      this.isOpen = true;
    }

    if (this.cardIndexInView === 1 && index === 1) {
      updatedFlex = firstCardFlex;
      updatedOpacity = firstCardOpacity;
      updatedMargins = firstCardMargins;
    } else if (this.cardIndexInView === 2 && index === 2) {
      updatedFlex = secondCardFlex;
      updatedOpacity = secondCardOpacity;
      updatedMargins = secondCardMargins;
    } else if (this.cardIndexInView === 3 && index === 3) {
      updatedFlex = thirdCardFlex;
      updatedOpacity = thirdCardOpacity;
      updatedMargins = thirdCardMargins;
    }

    this.updateCardIndex(index);

    Animated.parallel([
      Animated.spring(this.containerHeight, {
        toValue: finalHeight,
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      // flex animations
      Animated.spring(this.flex[MY_LISTINGS], {
        toValue: updatedFlex[MY_LISTINGS],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      Animated.spring(this.flex[REQUIRES_ATTENTION], {
        toValue: updatedFlex[REQUIRES_ATTENTION],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      Animated.spring(this.flex[IN_TRANSIT], {
        toValue: updatedFlex[IN_TRANSIT],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),
      Animated.spring(this.flex[COMPLETED], {
        toValue: updatedFlex[COMPLETED],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      // opacity animations
      Animated.spring(this.opacity[MY_LISTINGS], {
        toValue: updatedOpacity[MY_LISTINGS],
      }),

      Animated.spring(this.opacity[REQUIRES_ATTENTION], {
        toValue: updatedOpacity[REQUIRES_ATTENTION],
      }),

      Animated.spring(this.opacity[IN_TRANSIT], {
        toValue: updatedOpacity[IN_TRANSIT],
      }),

      Animated.spring(this.opacity[COMPLETED], {
        toValue: updatedOpacity[COMPLETED],
      }),

      // marginHorizontal animations
      Animated.spring(this.marginHorizontal[MY_LISTINGS], {
        toValue: updatedMargins[MY_LISTINGS],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      Animated.spring(this.marginHorizontal[REQUIRES_ATTENTION], {
        toValue: updatedMargins[REQUIRES_ATTENTION],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),

      Animated.spring(this.marginHorizontal[IN_TRANSIT], {
        toValue: updatedMargins[IN_TRANSIT],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),
      Animated.spring(this.marginHorizontal[COMPLETED], {
        toValue: updatedMargins[COMPLETED],
        stiffness: SHOW_CARD_ANIMATION_SPEED,
        damping: SHOW_CARD_DAMPING,
      }),
    ]).start();
  }

  render() {
    return (
      <Animated.View
        style={{
          zIndex: 2,
          position: 'absolute',
          height: this.containerHeight.interpolate({
            inputRange: [30, 90],
            outputRange: ['35%', '93%'],
          }),
          bottom: 0,
          left: 0,
          right: 0,
        }}
      >
        <WalletCard
          headerCount={this.props.myListingsCount}
          headerTitle="My Listings"
          headerColor="#9CCC65"
          flex={this.flex[MY_LISTINGS]}
          opacity={this.opacity[MY_LISTINGS]}
          marginHorizontal={this.marginHorizontal[MY_LISTINGS]}
          onPress={this.showCard}
          onPressParams={[
            expandedHeight,
            firstCardMargins,
            firstCardFlex,
            MY_LISTINGS,
            firstCardOpacity,
          ]}
          loading={this.props.loading}
        >
          {this.props.myListings}
        </WalletCard>
        <WalletCard
          headerCount={this.props.requiresAttentionListingsCount}
          headerTitle="Requires Attention"
          headerColor="red"
          flex={this.flex[REQUIRES_ATTENTION]}
          opacity={this.opacity[REQUIRES_ATTENTION]}
          marginHorizontal={this.marginHorizontal[REQUIRES_ATTENTION]}
          onPress={this.showCard}
          onPressParams={[
            expandedHeight,
            secondCardMargins,
            secondCardFlex,
            REQUIRES_ATTENTION,
            secondCardOpacity,
          ]}
          loading={this.props.loading}
        >
          {this.props.requiresAttentionListings}
        </WalletCard>
        <WalletCard
          headerCount={this.props.inTransitListingsCount}
          headerTitle="In Transit"
          headerColor="#9CCC65"
          flex={this.flex[IN_TRANSIT]}
          opacity={this.opacity[IN_TRANSIT]}
          marginHorizontal={this.marginHorizontal[IN_TRANSIT]}
          onPress={this.showCard}
          onPressParams={[
            expandedHeight,
            thirdCardMargins,
            thirdCardFlex,
            IN_TRANSIT,
            thirdCardOpacity,
          ]}
          loading={this.props.loading}
        >
          {this.props.inTransitListings}
        </WalletCard>
        <WalletCard
          headerCount={this.props.completedListingsCount}
          headerTitle="Completed"
          headerColor="#9CCC65"
          flex={this.flex[COMPLETED]}
          opacity={this.opacity[COMPLETED]}
          marginHorizontal={this.marginHorizontal[COMPLETED]}
          onPress={this.showCard}
          onPressParams={[
            expandedHeight,
            fourthCardMargins,
            fourthCardFlex,
            COMPLETED,
            fourthCardOpacity,
          ]}
          loading={this.props.loading}
        >
          {this.props.completedListings}
        </WalletCard>
      </Animated.View>
    );
  }
}

WalletCardView.propTypes = {
  myListingsCount: PropTypes.number.isRequired,
  requiresAttentionListingsCount: PropTypes.number.isRequired,
  inTransitListingsCount: PropTypes.number.isRequired,
  completedListingsCount: PropTypes.number.isRequired,
  myListings: PropTypes.node.isRequired,
  requiresAttentionListings: PropTypes.node.isRequired,
  inTransitListings: PropTypes.node.isRequired,
  completedListings: PropTypes.node.isRequired,
  loading: PropTypes.bool.isRequired,
  walletCardIsAnimatingToggle: PropTypes.func.isRequired,
};

export default WalletCardView;
