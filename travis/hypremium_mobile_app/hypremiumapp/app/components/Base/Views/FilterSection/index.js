import React, { PureComponent } from 'react';
import { LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import FilterSectionView from './FilterSectionView';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const UP_ANGLE = 180;
const DOWN_ANGLE = 0;

class FilterSection extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      selectionViewIsVisible: false,
      arrowDegree: DOWN_ANGLE,
    };
    this.selectionView = this.selectionView.bind(this);
  }

  componentWillUpdate() {
    if (this.props.modalVisibility) {
      return LayoutAnimation.configureNext(springAnimation);
    }
    return LayoutAnimation.configureNext(null);
  }

  selectionView() {
    const { selectionViewIsVisible: isVisible } = this.state;
    const arrowDegree = isVisible ? DOWN_ANGLE : UP_ANGLE;
    this.setState({
      selectionViewIsVisible: !isVisible,
      arrowDegree,
    });
  }

  render() {
    return (
      <FilterSectionView
        selectionViewIsVisible={this.state.selectionViewIsVisible}
        onPress={this.selectionView}
        headerLabel={this.props.headerLabel}
        subtitleLabel={this.props.subtitleLabel}
        arrowDegree={this.state.arrowDegree}
      >
        {this.state.selectionViewIsVisible && this.props.children}
      </FilterSectionView>
    );
  }
}

FilterSection.propTypes = {
  headerLabel: PropTypes.string.isRequired,
  subtitleLabel: PropTypes.string.isRequired,
  children: PropTypes.element.isRequired,
  modalVisibility: PropTypes.bool.isRequired,
};

export default FilterSection;
