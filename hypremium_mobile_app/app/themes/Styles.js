import { ifIphoneX } from 'react-native-iphone-x-helper';
import Scaled from './Scaled';
import Colors from './Colors';
import ApplicationStyles from './ApplicationStyles';

const { width, height } = Scaled.screen;

const Styles = {
  listContentInset: ifIphoneX(height * 0.04) || height * 0.05,
  blurredCardContainer: {
    height: Scaled.screen.width * 0.59,
    width: Scaled.screen.width * 0.425,
    paddingHorizontal: Scaled.screen.width * 0.2,
    marginTop: Scaled.screen.height * 0.02,
    borderRadius: Scaled.screen.width * 0.01,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.white,
    maxWidth: Scaled.screen.width * 0.425,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wideCard: {
    flexDirection: 'row',
    paddingVertical: Scaled.screen.width * 0.05,
    paddingHorizontal: Scaled.screen.width * 0.03,
    marginHorizontal: Scaled.screen.width * 0.05,
    marginVertical: 12,
    borderRadius: Scaled.screen.width * 0.05,
    flex: 1,
    height: Scaled.screen.width * 0.45,
    backgroundColor: '#fff',
    ...ApplicationStyles.baseShadow,
  },
};

export const loaderContainerHeight = isGridView => {
  if (isGridView) {
    return width * 0.14;
  }
  return width * 0.1;
};

export default Styles;
