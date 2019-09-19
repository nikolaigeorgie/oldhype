import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { LayoutAnimation } from 'react-native';
import TrendingListView from './Views';
import { Scaled } from '../../../../themes';
import TrendingListItem from '../../ListItems/TrendingListItem';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';
import { triggerMediumHapticFeedback } from '../../../../lib/utils/DeviceUtils';

const keyExtractor = item => `TrendingList.${item.id}`;

class TrendingList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      showAll: false,
    };
    this.onPressHeader = this.onPressHeader.bind(this);
    this.renderHeight = this.renderHeight.bind(this);
    this.renderItem = this.renderItem.bind(this);
  }

  componentWillUpdate() {
    if (this.state.showAll) {
      LayoutAnimation.configureNext(springAnimation);
    } else {
      LayoutAnimation.configureNext(null);
    }
  }
  onPressHeader() {
    triggerMediumHapticFeedback();
    this.setState({ showAll: !this.state.showAll });
  }

  renderHeight() {
    const itemHeight = Scaled.screen.width / 5;
    const height = itemHeight * 5;
    const finalHeight = height + 50;

    return this.state.showAll ? undefined : finalHeight;
  }
  renderItem(item) {
    return (
      <TrendingListItem
        index={item.index}
        item={item.item}
        componentId={this.props.componentId}
      />
    );
  }
  render() {
    return (
      <TrendingListView
        showAll={this.state.showAll}
        trending={this.props.trending}
        onPressHeader={this.onPressHeader}
        renderItem={this.renderItem}
        keyExtractor={keyExtractor}
        renderHeight={this.renderHeight()}
      />
    );
  }
}

TrendingList.propTypes = {
  // TODO update to actual trending endpoint
  trending: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  trending: state.inventory.products.trendingProducts.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(TrendingList);
