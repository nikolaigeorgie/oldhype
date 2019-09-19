import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import CustomNavBar from '../../../components/Base/NavBars/CustomNavBar/index';
import ShowAllHeader from './ShowAllHeader';
import { Images, Scaled } from '../../../themes/index';
import ClearHeader from '../../../components/ClearHeader/index';

class ShowAllScenesView extends PureComponent {
  render() {
    return (
      <View>
        <ClearHeader showDivider>
          <CustomNavBar
            top={0}
            title=""
            marginTop={Scaled.navBarOffset}
            isHeaderLogo
            leftImage={Images.backArrowIcon}
            onPressLeft={this.props.onPressLeft}
          />
          <ShowAllHeader
            headerText={this.props.headerText}
            totalAddedProducts={this.props.totalAddedProducts}
          />
        </ClearHeader>
        {this.props.children}
      </View>
    );
  }
}

ShowAllScenesView.propTypes = {
  onPressLeft: PropTypes.func.isRequired,
  headerText: PropTypes.string.isRequired,
  totalAddedProducts: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
};

export default ShowAllScenesView;
