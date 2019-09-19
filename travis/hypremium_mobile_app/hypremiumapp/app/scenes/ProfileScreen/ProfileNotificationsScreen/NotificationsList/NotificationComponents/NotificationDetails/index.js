import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { Text, View, Image } from 'react-native';
import { Images } from '../../../../../../themes';
import styles from './styles';

const renderDate = date => {
  if (moment(date).isSame(moment(), 'day')) {
    return moment(date).format('h:mm a');
  }
  return moment(date).format('MM/DD/YY');
};

const renderPrice = price => {
  if (price) {
    return <Text style={styles.price}>{` $${price}`}</Text>;
  }
  return <Text />;
};

class NotificationDetails extends PureComponent {
  render() {
    const { title, price, date, touched } = this.props;

    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          <Text>{title}</Text>
          {renderPrice(price)}
        </Text>
        <View style={styles.dateContainer}>
          <Text style={styles.date}>{renderDate(date)}</Text>
          {touched && <Image source={Images.readCheck} style={styles.check} />}
        </View>
      </View>
    );
  }
}

NotificationDetails.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.number,
  date: PropTypes.string.isRequired,
  touched: PropTypes.bool.isRequired,
};

NotificationDetails.defaultProps = {
  price: null,
};

export default NotificationDetails;
