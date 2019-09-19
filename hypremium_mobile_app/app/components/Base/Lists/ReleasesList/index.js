import React, { Component } from 'react';
import { Text, View } from 'react-native';
import { connect } from 'react-redux';
import moment from 'moment';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import ReleasesListItem from '../../ListItems/ReleasesListItem';
import AnimatedGridList from '../AnimatedGridList';
import styles from './styles';

class ReleasesList extends Component {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }

  renderItem(data, animatedValue) {
    return data.map((item, index) => (
      <ReleasesListItem
        item={item}
        index={index}
        key={item.id}
        componentId={this.props.componentId}
        animatedValue={animatedValue}
      >
        <LinearGradient
          colors={[
            'rgba(0, 0, 0, 0.2)',
            'rgba(0, 0, 0, 0.3)',
            'rgba(0, 0, 0, 1)',
          ]}
          style={styles.linearGradient}
        >
          <Text style={styles.date}>
            <Text>
              {`${moment(item.release_date)
                .format('dddd')
                .toUpperCase()}`}
            </Text>
            <Text>{` ${moment(item.release_date).format('D/M')}`}</Text>
          </Text>

          <Text
            numberOfLines={2}
            style={styles.title}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {item.title.toUpperCase()}
          </Text>
        </LinearGradient>
      </ReleasesListItem>
    ));
  }

  render() {
    return (
      <View
        style={[
          styles.container,
          this.props.releasesItems.length === 0 && { height: 0 },
        ]}
      >
        <AnimatedGridList
          data={this.props.releasesItems}
          isMounted
          renderItem={this.renderItem}
          dataLength={this.props.releasesItems.length}
          isPopularPage
          isGridView={false}
          centerContent={false}
          decelerationRate={0}
        />
      </View>
    );
  }
}

ReleasesList.propTypes = {
  releasesItems: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      release_date: PropTypes.string.isRequired,
    }).isRequired,
  ),
  componentId: PropTypes.string.isRequired,
};

ReleasesList.defaultProps = {
  releasesItems: [],
};

const mapStateToProps = state => ({ releasesItems: state.inventory.releases });

export default connect(
  mapStateToProps,
  null,
)(ReleasesList);
