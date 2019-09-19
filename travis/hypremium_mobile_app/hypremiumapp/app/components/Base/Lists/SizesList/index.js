import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Text, View, TouchableOpacity, FlatList } from 'react-native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { Scaled } from '../../../../themes';
import styles from './styles';
import FilterHeader from '../../../../scenes/FilterModal/FilterHeader/index';

class SizesList extends PureComponent {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }
  componentDidMount() {
    this.animateToSelectedItem();
  }

  toggleListItem(index) {
    ReactNativeHapticFeedback.trigger('impactLight', true);
    if (this.props.mySize) {
      this.props.onChange(this.props.data[index].itemText);
    } else {
      this.props.onChange(index, this.props.filterType);
    }
  }

  animateToSelectedItem() {
    if (this.props.initialValue) {
      setTimeout(() => {
        const elementPos = this.props.data
          .map(x => x.itemText)
          .indexOf(this.props.initialValue);
        this.flatList.scrollToIndex({
          animated: true,
          index: elementPos,
          viewPosition: 0.5,
        });
      }, 500);
    }
  }

  toggleStyles(index) {
    if (this.props.mySize) {
      return this.props.data[index].itemText === this.props.initialValue
        ? styles.itemTextSelected
        : styles.itemTextNotSelected;
    }
    return this.props.data[index].isSelected
      ? styles.itemTextSelected
      : styles.itemTextNotSelected;
  }

  renderItem({ item, index }) {
    return (
      <TouchableOpacity
        style={styles.listItem}
        onPress={() => this.toggleListItem(index)}
      >
        <Text style={this.toggleStyles(index)}>{item.itemText}</Text>
      </TouchableOpacity>
    );
  }

  renderContainerStyles() {
    if (this.props.isFilters) {
      return styles.filterContainer;
    }
    return this.props.mySize ? styles.mySizeContainer : styles.sizeContainer;
  }

  render() {
    return (
      <View style={{ maxHeight: this.props.maxHeight }}>
        {this.props.mySize ? null : (
          <FilterHeader text={this.props.headerText} />
        )}
        <View
          style={[
            styles.container,
            { marginTop: this.props.marginTop },
            this.renderContainerStyles(),
          ]}
        >
          {this.props.mySize ? (
            <Text style={styles.mySizeHeader}>{this.props.headerText}</Text>
          ) : null}
          <FlatList
            contentContainerStyle={styles.flatListContainer}
            data={this.props.data}
            ref={ref => {
              this.flatList = ref;
            }}
            initialNumToRender={50}
            keyExtractor={item => `SizesList.${item.itemText}`}
            renderItem={this.renderItem}
            horizontal
            extraData={this.props.data}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </View>
    );
  }
}

SizesList.propTypes = {
  marginTop: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  headerText: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  filterType: PropTypes.string.isRequired,
  mySize: PropTypes.bool,
  initialValue: PropTypes.string,
  isFilters: PropTypes.bool,
  maxHeight: PropTypes.number,
};

SizesList.defaultProps = {
  marginTop: 0,
  mySize: false,
  initialValue: '',
  isFilters: false,
  maxHeight: Scaled.screen.width,
};

export default SizesList;
