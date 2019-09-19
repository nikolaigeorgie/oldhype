import React, { PureComponent } from 'react';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../themes';
import FeaturedListItemView from './Views';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;

class FeaturedListItem extends PureComponent {
  constructor(props) {
    super(props);

    this.handleOnPress = this.handleOnPress.bind(this);
    this.registerFeaturedListRef = this.registerFeaturedListRef.bind(this);
  }

  handleOnPress() {
    this.featuredListItem.refs[
      `FeaturedList${this.props.item.item.id}`
    ].measure((fx, fy, width, height, px, py) => {
      NavigationActions.featuredDetailsLightBox({
        item: this.props.item,
        x: px,
        y: py,
        height,
        width,
      });
    });
  }

  registerFeaturedListRef(ref) {
    this.featuredListItem = ref;
  }

  render() {
    return (
      <FeaturedListItemView
        ref={this.registerFeaturedListRef}
        item={this.props.item.item}
        onPress={this.handleOnPress}
        height={this.props.height}
        width={this.props.width}
      />
    );
  }
}

FeaturedListItem.propTypes = {
  item: PropTypes.shape({
    item: PropTypes.shape({
      background_image: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
};

FeaturedListItem.defaultProps = {
  height: CARD_HEIGHT,
  width: CARD_WIDTH,
};

export default FeaturedListItem;
