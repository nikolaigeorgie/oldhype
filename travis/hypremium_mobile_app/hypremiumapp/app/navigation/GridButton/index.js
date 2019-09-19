import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image } from 'react-native';
import { connect } from 'react-redux';
import { Images } from '../../themes';
import styles from './styles';
import {
  toggleShopAllTabState,
  togglePopularTabState,
  toggleRecentTabState,
} from '../../redux/Styles/actions';

class GridButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentStoreTab: props.currentStoreTab,
    };
  }
  getGridStatus() {
    return {
      shopAll: this.props.shopAllTabGrid,
      recent: this.props.recentTabGrid,
      popular: this.props.popularTabGrid,
    }[this.state.currentStoreTab];
  }

  renderGridButton() {
    const currentTabGridStatus = this.getGridStatus();
    return (
      <TouchableOpacity
        hitSlop={{
          top: 10,
          bottom: 10,
          left: 10,
          right: 10,
        }}
        onPress={() => this.props.toggleGridView(this.props)}
      >
        <Image
          resizeMode="contain"
          style={styles.gridIcon}
          source={currentTabGridStatus ? Images.gridSingle : Images.gridCascade}
        />
      </TouchableOpacity>
    );
  }

  render() {
    return this.renderGridButton();
  }
}

GridButton.propTypes = {
  toggleGridView: PropTypes.func,
  currentStoreTab: PropTypes.string.isRequired,
  searchResultsTabGrid: PropTypes.bool.isRequired,
  popularTabGrid: PropTypes.bool.isRequired,
  recentTabGrid: PropTypes.bool.isRequired,
};

GridButton.defaultProps = {
  toggleGridView: () => null,
};

const mapStateToProps = state => ({
  currentStoreTab: state.styles.gridButtonData.currentStoreTab,
  searchResultsTabGrid: state.styles.gridButtonData.searchResultsTabGrid,
  popularTabGrid: state.styles.gridButtonData.popularTabGrid,
  recentTabGrid: state.styles.gridButtonData.recentTabGrid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
  toggleGridView: props => {
    if (props.currentStoreTab === 'shopAll') {
      dispatch(toggleShopAllTabState(!props.shopAllTabGrid));
    } else if (props.currentStoreTab === 'popular') {
      dispatch(togglePopularTabState(props.popularTabGrid));
    } else if (props.currentStoreTab === 'recent') {
      dispatch(toggleRecentTabState(!props.recentTabGrid));
    }
  },
});

export default connect(mapStateToProps, mapDispatchToProps)(GridButton);
