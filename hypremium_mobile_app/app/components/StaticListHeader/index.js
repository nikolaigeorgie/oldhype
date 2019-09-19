import React, { PureComponent } from 'react';
import { Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import SortButton from '../Base/Buttons/SortButton';
import styles from './styles';

class StaticListHeader extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          { opacity: this.props.animatedOpacity, top: this.props.top },
          styles.header,
        ]}
      >
        <Text style={[styles.sectionStaticHeader]}>
          {this.props.headerText}
        </Text>
        {!this.props.loading && (
          <SortButton
            onPress={this.props.onPress}
            filterText={this.props.filterText}
          />
        )}
      </Animated.View>
    );
  }
}

StaticListHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
  filterText: PropTypes.string.isRequired,
  onPress: PropTypes.func,
  animatedOpacity: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  top: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  loading: PropTypes.bool,
};

StaticListHeader.defaultProps = {
  onPress: null,
  top: 0,
  loading: false,
};

export default StaticListHeader;
