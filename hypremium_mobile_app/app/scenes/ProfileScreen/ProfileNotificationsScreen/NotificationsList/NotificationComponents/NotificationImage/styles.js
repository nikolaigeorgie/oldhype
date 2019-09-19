import { StyleSheet } from 'react-native';
import { ApplicationStyles, Scaled, Colors } from '../../../../../../themes';

const CARD_DIAMETER = Scaled.screen.width / 5;

export default StyleSheet.create({
  container: {
    marginHorizontal: Scaled.screen.width * 0.05,
    borderRadius: CARD_DIAMETER,
    alignItems: 'center',
    justifyContent: 'center',
    ...ApplicationStyles.listingsShadow,
    backgroundColor: Colors.white,
  },
  imageContainer: {
    borderRadius: CARD_DIAMETER / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#D5D5D5',
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: CARD_DIAMETER / 2,
    alignSelf: 'center',
    padding: 2,
    backgroundColor: 'white',
  },
  orderStyle: {
    padding: 2,
    borderRadius: CARD_DIAMETER / 2,
    borderWidth: 0,
  },
});
