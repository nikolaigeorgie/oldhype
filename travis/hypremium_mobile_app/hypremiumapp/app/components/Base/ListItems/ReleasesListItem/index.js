import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import ReleasesListItemView from './Views';
import { Scaled } from '../../../../themes';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.48;

class ReleasesListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.handleOnPress = this.handleOnPress.bind(this);
    this.registerReleaseItemRef = this.registerReleaseItemRef.bind(this);
  }

  handleOnPress() {
    this.releaseListItem.refs[`ReleaseList${this.props.item.id}`].measure(
      (fx, fy, width, height, px, py) => {
        NavigationActions.releasesDetailsLightBox({
          item: this.props.item,
          x: px,
          y: py,
          height,
          width,
        });
      },
    );
  }

  registerReleaseItemRef(ref) {
    this.releaseListItem = ref;
  }

  render() {
    return (
      <ReleasesListItemView
        item={this.props.item}
        height={this.props.height}
        backgroundColor={this.props.backgroundColor}
        width={this.props.width}
        onPress={this.handleOnPress}
        ref={this.registerReleaseItemRef}
      >
        {this.props.children}
      </ReleasesListItemView>
    );
  }
}

ReleasesListItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
  }).isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
  children: PropTypes.node,
  backgroundColor: PropTypes.string,
};

ReleasesListItem.defaultProps = {
  height: CARD_HEIGHT,
  width: CARD_WIDTH,
  children: null,
  backgroundColor: 'rgba(0, 0, 0, 0)',
};

export default ReleasesListItem;
