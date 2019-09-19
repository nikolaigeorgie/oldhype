import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  Keyboard,
  TouchableOpacity,
  TextInput,
  View,
  Animated,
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
    this.toggleSearchAnimations = this.toggleSearchAnimations.bind(this);
    this.iconPressed = this.iconPressed.bind(this);
    this.submitSearch = this.submitSearch.bind(this);
    this.updateSearchText = this.updateSearchText.bind(this);
    this.storeTextInput = this.storeTextInput.bind(this);
    this.storeSearchSuggestions = this.storeSearchSuggestions.bind(this);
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

  componentWillUnmount() {
    this.keyboardWillShowSub.remove();
    this.keyboardWillHideSub.remove();
    this.setState({ searchSuggestionsExpanded: false });
  }

  keyboardWillShow(e) {
    const visible = true;
    this.props.keyboardTriggered(visible);
    this.toggleSearchSuggestions(e);
  }

  keyboardWillHide() {
    const visible = false;
    this.props.keyboardTriggered(visible);
    this.hideSearchSuggestions();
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
    this.searchSuggestions.fadeOut();
    Animated.timing(this.searchSuggestionsTop, {
      duration: HIDE_KEYBOARD_DURATION,
      toValue: HIDDEN_TO_VALUE,
    }).start(() => {
      this.setState({
        searchSuggestionsExpanded: false,
      });
    });
  }

  toggleSearchAnimations(item) {
    this.props.submitSearch(item);
    if (this.state.searchSuggestionsExpanded) {
      return Keyboard.dismiss();
    }
    return this.textInput.focus();
  }

  iconPressed() {
    this.props.iconPressed();
    if (this.state.searchSuggestionsExpanded) {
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
    this.toggleSearchAnimations(term);
    saveSearchQuery(term, brands, categories);
  }

  render() {
    return (
      <Animated.View
        onPress={this.iconPressed}
        style={styles.searchWrapperCollapsed}
      >
        <Animated.View
          style={[
            styles.searchView,
            {
              marginTop: this.props.searchScrollOffset,
              top: this.props.top,
            },
          ]}
          ref={this.storeSearchBar}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={this.iconPressed}
            style={styles.searchContainer}
          >
            <TextInput
              onChangeText={this.updateSearchText}
              blurOnSubmit
              value={this.state.searchText}
              enablesReturnKeyAutomatically
              returnKeyType="search"
              style={styles.textInput}
              onSubmitEditing={this.submitSearch}
              autoCorrect={false}
              keyboardAppearance="dark"
              ref={this.storeTextInput}
              onFocus={this.props.onFocus}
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
              {this.state.searchSuggestionsExpanded && (
                <SearchSuggestionsList
                  closeModal={this.toggleSearchAnimations}
                  searchText={this.state.searchText}
                />
              )}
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
  top: PropTypes.number,
  submitSearch: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  iconPressed: PropTypes.func,
  onFocus: PropTypes.func,
};

SearchBar.defaultProps = {
  searchScrollOffset: { value: 0 },
  recentSearches: [],
  searchText: '',
  top: 68,
  placeholder: '',
  iconPressed: () => {},
  keyboardTriggered: () => {},
};

const mapStateToProps = state => ({
  brands: state.inventory.brands.data.results,
  categories: state.inventory.categories.data.results,
});

export default connect(
  mapStateToProps,
  null,
)(SearchBar);
