import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Fonts } from '../../../../../themes';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  mainContainer: {
    marginTop: 40,
    marginBottom: 10,
    flex: 1,
  },
  statusView: {
    position: 'absolute',
    flexDirection: 'column',
    alignSelf: 'center',
    justifyContent: 'space-between',
    height: '100%',
  },
  progressBar: {
    backgroundColor: Colors.steel,
    width: 6,
    height: '95%',
    position: 'absolute',
    alignSelf: 'center',
  },
  tooltipContainer: {
    position: 'absolute',
    paddingTop: 12,
    paddingBottom: 30,
    right: -width * 0.12,
    height: '100%',
  },
  progressTooltip: {
    backgroundColor: Colors.steel,
    alignSelf: 'flex-end',
    width: 1.5,
  },
  tooltipEdge: {
    position: 'absolute',
    backgroundColor: Colors.steel,
    width: 15,
    height: 2,
    left: -15,
  },
  tooltipTop: {
    top: 0,
  },
  tooltipBottom: {
    bottom: 0,
  },
  tooltipTextContainer: {
    position: 'absolute',
    justifyContent: 'center',
    marginTop: 10,
  },
  tooltipText: {
    fontFamily: Fonts.type.medium,
    position: 'absolute',
    fontSize: width * 0.027,
    width: width * 0.31,
    left: 12,
  },
  filledProgress: {
    backgroundColor: Colors.green,
    width: '100%',
  },
});
