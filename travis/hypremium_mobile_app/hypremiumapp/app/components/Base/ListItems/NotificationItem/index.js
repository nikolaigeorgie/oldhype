import React, { Component } from 'react';
import { Text, View, Switch } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

export default class NotificationItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      title: props.title,
      toggled: props.toggled,
    };
  }

  componentWillReceiveProps(nextProps) {
    this.setState({ toggled: nextProps.toggled });
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <Text style={styles.text}>{this.state.title}</Text>
        <Switch
          onValueChange={value => {
            this.setState({ toggled: value }, () => this.props.onPress());
          }}
          value={this.state.toggled}
          style={styles.switch}
        />
      </View>
    );
  }
}

NotificationItem.propTypes = {
  title: PropTypes.string.isRequired,
  toggled: PropTypes.bool.isRequired,
  onPress: PropTypes.func,
};

NotificationItem.defaultProps = {
  onPress: () => {},
};
