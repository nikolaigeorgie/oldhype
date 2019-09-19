import React, { PureComponent } from 'react';
import { View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

/*
 * This component takes a title, and either a left image, or a left component.
 * It can also take a right component.
 */

class SettingsListHeader extends PureComponent {
  constructor(props) {
    super(props);

    this.handleLeftPortion = this.handleLeftPortion.bind(this);
  }

  handleLeftPortion() {
    if (this.props.leftComponent) {
      return this.props.leftComponent;
    }

    return (
      !this.props.noImage && (
        <Image
          style={[styles.image, this.props.item.imageStyles]}
          source={this.props.item.image}
          resizeMode="contain"
        />
      )
    );
  }

  handleRightPortion() {
    if (this.props.rightComponent) {
      return (
        <View style={styles.rightPortion}>{this.props.rightComponent}</View>
      );
    }

    return null;
  }

  render() {
    return (
      <View style={[styles.mainContainer, { marginTop: this.props.marginTop }]}>
        <View style={styles.itemsContainer}>
          <View style={styles.leftPortion}>
            {this.handleLeftPortion()}
            <Text style={styles.text} ellipsizeMode="tail" numberOfLines={1}>
              {this.props.item.title}
            </Text>
          </View>
          {this.handleRightPortion()}
        </View>
        <View style={styles.line} />
      </View>
    );
  }
}

SettingsListHeader.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.oneOfType(PropTypes.number, PropTypes.string).isRequired,
    imageStyles: PropTypes.object,
    title: PropTypes.string,
  }),
  noImage: PropTypes.bool,
  marginTop: PropTypes.number,
  leftComponent: PropTypes.node,
  rightComponent: PropTypes.node,
};

SettingsListHeader.defaultProps = {
  item: { image: null, title: '', imageStyles: {} },
  noImage: false,
  marginTop: 0,
  leftComponent: null,
  rightComponent: null,
};

export default SettingsListHeader;
