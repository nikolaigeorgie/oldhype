import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { FlatList, View } from 'react-native';
import SubCategoryItem from '../../ListItems/SubCategoryItem/index';
import styles from './styles';

const keyExtractor = (item, index) => `SubCategoriesList.${index}`;

class SubCategories extends PureComponent {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }
  renderItem(item) {
    return <SubCategoryItem onPress={this.props.onPress} item={item.item} />;
  }

  render() {
    const { data } = this.props;

    return (
      <View style={styles.container}>
        <FlatList
          horizontal
          contentInsetAdjustmentBehavior="never"
          contentContainerStyle={styles.contentContainer}
          data={data}
          renderItem={this.renderItem}
          keyExtractor={keyExtractor}
        />
      </View>
    );
  }
}

SubCategories.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default SubCategories;
