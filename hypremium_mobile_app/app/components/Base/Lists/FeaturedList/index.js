import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import FeaturedListItem from '../../ListItems/FeaturedListItem';
import AnimatedGridList from '../AnimatedGridList';
import styles from './styles';

class FeaturedList extends PureComponent {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }

  renderItem(data, animatedValue) {
    return data.map((item, index) => (
      <FeaturedListItem
        item={item}
        index={index}
        key={item.id}
        componentId={this.props.componentId}
        animatedValue={animatedValue}
      />
    ));
  }

  render() {
    const { features } = this.props;
    return (
      <View style={[styles.container, features.length === 0 && { height: 0 }]}>
        <AnimatedGridList
          data={features}
          isMounted
          renderItem={this.renderItem}
          dataLength={features.length}
          isPopularPage
          isGridView={false}
          centerContent={false}
          decelerationRate={0}
        />
      </View>
    );
  }
}

FeaturedList.propTypes = {
  features: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      background_image: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  features: state.inventory.features,
});

export default connect(
  mapStateToProps,
  null,
)(FeaturedList);
