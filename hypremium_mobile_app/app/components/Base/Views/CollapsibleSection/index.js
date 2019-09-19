import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { LayoutAnimation } from 'react-native';
import CollapsibleSectionView from './CollapsibleSectionView';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const UP_ANGLE = 180;
const DOWN_ANGLE = 270;

class CollapsibleSection extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      selectionViewIsVisible: false,
      arrowDegree: DOWN_ANGLE,
    };
    this.toggleView = this.toggleView.bind(this);
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  toggleView() {
    const { selectionViewIsVisible: isVisible } = this.state;
    const arrowDegree = isVisible ? DOWN_ANGLE : UP_ANGLE;
    this.setState({
      selectionViewIsVisible: !isVisible,
      arrowDegree,
    });
  }

  render() {
    return (
      <CollapsibleSectionView
        onPress={this.toggleView}
        headerLabel={this.props.headerLabel}
        selectionViewIsVisible={this.state.selectionViewIsVisible}
        arrowDegree={this.state.arrowDegree}
        allSelected={this.props.allSelected}
        allVisible={this.state.arrowDegree === UP_ANGLE}
        boldAll={this.props.boldAll}
        isAllSelected={this.props.isAllSelected}
      >
        {this.state.selectionViewIsVisible && this.props.children}
      </CollapsibleSectionView>
    );
  }
}

CollapsibleSection.propTypes = {
  children: PropTypes.node.isRequired,
  headerLabel: PropTypes.string.isRequired,
  allSelected: PropTypes.func.isRequired,
  isAllSelected: PropTypes.bool.isRequired,
  boldAll: PropTypes.bool,
};

CollapsibleSection.defaultProps = {
  boldAll: false,
};

export default CollapsibleSection;
