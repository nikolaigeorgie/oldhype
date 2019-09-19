import React, { Component } from 'react';
import { Text } from 'react-native';
import { connect } from 'react-redux';
import moment from 'moment';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import ReleasesListView from './Views';
import ReleasesListItem from '../../ListItems/ReleasesListItem';
import styles from './styles';

const renderItem = data => (
  <ReleasesListItem item={data.item} index={data.index}>
    <LinearGradient
      colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 1)']}
      style={styles.linearGradient}
    >
      <Text style={styles.date}>
        <Text>
          {`${moment(data.item.release_date)
            .format('dddd')
            .toUpperCase()}`}
        </Text>
        <Text>{` ${moment(data.item.release_date).format('hh:mm')}`}</Text>
      </Text>

      <Text
        numberOfLines={2}
        style={styles.title}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
      >
        {data.item.title.toUpperCase()}
      </Text>
    </LinearGradient>
  </ReleasesListItem>
);

class ReleasesList extends Component {
  render() {
    return (
      <ReleasesListView
        releasesItems={this.props.releasesItems}
        renderItem={renderItem}
      />
    );
  }
}

ReleasesList.propTypes = {
  // TODO update to valid endpoint
  releasesItems: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      release_date: PropTypes.string.isRequired,
    }).isRequired,
  ),
};

ReleasesList.defaultProps = {
  featuredItems: [],
};

const mapStateToProps = state => ({ releasesItems: state.inventory.releases });

export default connect(
  mapStateToProps,
  null,
)(ReleasesList);
