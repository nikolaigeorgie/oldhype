import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end',
  },
  modal: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 0,
    shadowColor: '#ddd',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 1.0,
    shadowRadius: 2,
    elevation: 1,
    width: '100%',
  },
});
