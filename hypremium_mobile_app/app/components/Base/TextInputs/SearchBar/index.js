import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  Keyboard,
  TouchableOpacity,
  TextInput,
  View,
  Animated,
  LayoutAnimation,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { connect } from 'react-redux';
import SearchSuggestionsList from '../../Lists/SearchSuggestionsList/index';
import styles from './styles';
import SearchBarIcon from './SearchBarIcon/index';
import {
  GA_ACTIONS,
  GA_CATEGORIES,
  trackScreenEvent,
} from '../../../../lib/GoogleAnalytics';
import { saveSearchQuery } from '../../../../lib/utils/SearchingUtils';
import { Colors } from '../../../../themes';
import { springAnimation } from '../../../../lib/utils/AnimationUtils';

const SEARCH_SUGGESTIONS_ANIMATION = 200;
const HIDE_KEYBOARD_DURATION = 400;
const HIDDEN_TO_VALUE = -1000;

class SearchBar extends Component {
  static trackSearch(term) {
    const { buttonPressed: category } = GA_CATEGORIES;
    const { search: action } = GA_ACTIONS;
    const payload = {
      label: term,
    };
    trackScreenEvent(category, action, payload);
  }

  constructor(props) {
    super(props);
    this.state = {
      searchText: props.searchText,
      searchSuggestionsExpanded: false,
    };
    this.searchSuggestionsTop = new Animated.Value(-1000);
    this.searchSuggestionsHeight = new Animated.Value(0);
    this.storeSearchBar = this.storeSearchBar.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.handleSearchSubmission = this.handleSearchSubmission.bind(this);
    this.iconPressed = this.iconPressed.bind(this);
    this.submitSearch = this.submitSearch.bind(this);
    this.updateSearchText = this.updateSearchText.bind(this);
    this.storeTextInput = this.storeTextInput.bind(this);
    this.storeSearchSuggestions = this.storeSearchSuggestions.bind(this);
    this.focusInput = this.focusInput.bind(this);
  }

  componentDidMount() {
    this.keyboardWillShowSub = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );

    this.keyboardWillHideSub = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(springAnimation);
  }

  componentWillUnmount() {
    this.keyboardWillShowSub.remove();
    this.keyboardWillHideSub.remove();
  }

  keyboardWillShow(e) {
    this.toggleSearchSuggestions(e);
  }

  keyboardWillHide() {
    this.hideSearchSuggestions();
  }

  focusInput() {
    return this.textInput.focus();
  }

  toggleSearchSuggestions(e) {
    if (this.state.searchSuggestionsExpanded) return;
    this.searchSuggestions.fadeIn();
    this.searchBar._component.measure((fx, fy, width, height, px, py) => {
      Animated.parallel([
        Animated.timing(this.searchSuggestionsHeight, {
          duration: SEARCH_SUGGESTIONS_ANIMATION,
          toValue: e.endCoordinates.screenY - py - height,
        }),

        Animated.timing(this.searchSuggestionsTop, {
          duration: SEARCH_SUGGESTIONS_ANIMATION,
          toValue: 0,
        }),
      ]).start(() => {
        this.setState({ searchSuggestionsExpanded: true });
      });
    });
  }

  hideSearchSuggestions() {
    Animated.timing(this.searchSuggestionsTop, {
      duration: HIDE_KEYBOARD_DURATION,
      toValue: HIDDEN_TO_VALUE,
    }).start(() => {
      this.setState({
        searchSuggestionsExpanded: false,
      });
    });
  }

  handleSearchSubmission(item) {
    this.props.submitSearch(item);
    return Keyboard.dismiss();
  }

  iconPressed() {
    if (this.state.searchSuggestionsExpanded) {
      this.setState({ searchText: '' });
      this.props.iconPressed();
      return Keyboard.dismiss();
    }
    return this.textInput.focus();
  }

  updateSearchText(searchText) {
    this.setState({ searchText });
  }

  storeSearchBar(ref) {
    this.searchBar = ref;
  }

  storeTextInput(ref) {
    this.textInput = ref;
  }

  storeSearchSuggestions(ref) {
    this.searchSuggestions = ref;
  }

  submitSearch() {
    const { searchText: term } = this.state;
    const { brands, categories } = this.props;
    SearchBar.trackSearch(term);
    this.props.submitSearch(term);
    Keyboard.dismiss();
    saveSearchQuery(term, brands, categories);
  }

  render() {
    return (
      <Animated.View
        style={[
          styles.searchWrapperCollapsed,
          {
            top: this.props.searchScrollOffset,
          },
        ]}
      >
        <Animated.View style={[styles.searchView]} ref={this.storeSearchBar}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={this.focusInput}
            style={styles.searchContainer}
          >
            <TextInput
              onChangeText={this.updateSearchText}
              blurOnSubmit
              value={this.state.searchText}
              enablesReturnKeyAutomatically
              returnKeyType="search"
              onTouchStart={this.focusInput}
              style={styles.textInput}
              onSubmitEditing={this.submitSearch}
              autoCorrect={false}
              keyboardAppearance="dark"
              ref={this.storeTextInput}
              placeholder={this.props.placeholder}
            />
            <SearchBarIcon
              showCloseButton={this.state.searchSuggestionsExpanded}
              onIconPress={this.iconPressed}
              tintColor={
                this.state.searchText.length > 0
                  ? Colors.black
                  : Colors.HMediumGray
              }
            />
          </TouchableOpacity>
          <View style={styles.searchSuggestionsView}>
            <Animatable.View
              ref={this.storeSearchSuggestions}
              style={[
                styles.searchSuggestionsView,
                {
                  marginTop: this.searchSuggestionsTop,
                  height: this.searchSuggestionsHeight,
                  zIndex: -1,
                  opacity: 0,
                },
              ]}
            >
              <SearchSuggestionsList
                closeModal={this.handleSearchSubmission}
                searchText={this.state.searchText}
              />
            </Animatable.View>
          </View>
        </Animated.View>
      </Animated.View>
    );
  }
}

SearchBar.propTypes = {
  searchScrollOffset: PropTypes.shape({
    value: PropTypes.number,
  }),
  recentSearches: PropTypes.arrayOf(PropTypes.shape({})),
  searchText: PropTypes.string,
  submitSearch: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  iconPressed: PropTypes.func,
};

SearchBar.defaultProps = {
  searchScrollOffset: { value: 0 },
  recentSearches: [],
  searchText: '',
  placeholder: '',
  iconPressed: () => {},
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
  categories: state.inventory.categories.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(SearchBar);
