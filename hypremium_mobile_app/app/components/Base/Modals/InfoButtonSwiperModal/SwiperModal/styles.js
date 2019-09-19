import { StyleSheet } from 'react-native';
import { Fonts, Scaled, Colors } from '../../../../../themes/index';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exitButton: {
    position: 'absolute',
    zIndex: 1,
    top: 20,
    right: 20,
  },
  xIcon: {
    height: 18,
    width: 18,
    tintColor: '#000',
  },
  modal: {
    height: Scaled.screen.width * 0.9,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    borderRadius: 15,
  },
  titleAndImage: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 50,
    paddingTop: 45,
  },
  title: {
    flex: 1,
    fontSize: Scaled.fontSize.h9,
    fontFamily: Fonts.type.bold,
  },
  image: {
    flex: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    backgroundColor: Colors.spaceGray,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: -10,
  },
  dot: {
    backgroundColor: Colors.softGray,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: -10,
  },
  pageContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 50,
  },
  pageBody: {
    fontSize: Scaled.fontSize.h9,
    color: Colors.HDarkGray,
    fontFamily: Fonts.type.light,
    lineHeight: 25,
    textAlign: 'center',
  },
});
