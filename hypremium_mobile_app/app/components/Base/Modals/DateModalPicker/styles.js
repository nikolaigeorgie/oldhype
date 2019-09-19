import { StyleSheet } from 'react-native';
import { Colors } from '../../../../themes/index';

export default StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.white,
  },
  closeButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopColor: '#e2e2e2',
    borderTopWidth: 0,
    borderBottomColor: '#e2e2e2',
    borderBottomWidth: 0,
    right: 10,
  },
  closeButton: {
    paddingRight: 10,
    paddingTop: 10,
    paddingBottom: 10,
  },
  closeButtonText: {
    color: '#027afe',
  },
  datePicker: { width: '100%' },
});
