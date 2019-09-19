import { Navigation } from 'react-native-navigation';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import Routes from './Routes';
import { Images, Colors } from '../../../themes';
import formatBadgeCount from '../../../lib/utils/FormatBadgeCount';

const GENERAL_STYLING = {
  iconColor: 'rgba(50, 50, 50, 0.3)',
  selectedIconColor: Colors.black,
  iconInsets: ifIphoneX({ top: 8, left: 0, bottom: -8, right: 0 }) || {
    top: 4,
    left: 0,
    bottom: -4,
    right: 0,
  },
};

const BOTTOM_TABS_SETTINGS = {
  hideShadow: true,
  drawBehind: true,
  translucent: true,
  transparent: false,
};

export async function startTabBar(count, isBackgroundNotification) {
  Navigation.setDefaultOptions({
    topBar: {
      visible: false,
    },
    layout: {
      backgroundColor: Colors.white,
    },
  });
  await Navigation.setRoot({
    root: {
      bottomTabs: {
        id: 'BottomTabsId',
        children: [
          {
            stack: {
              children: [
                {
                  component: {
                    name: Routes.StoreScreen,
                    options: {
                      bottomTabs: {
                        ...BOTTOM_TABS_SETTINGS,
                      },
                      bottomTab: {
                        icon: Images.filledHome,
                        ...GENERAL_STYLING,
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            stack: {
              children: [
                {
                  component: {
                    name: Routes.SearchScreen,
                    options: {
                      bottomTabs: {
                        ...BOTTOM_TABS_SETTINGS,
                      },
                      bottomTab: {
                        icon: Images.filledSearch,
                        ...GENERAL_STYLING,
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            stack: {
              children: [
                {
                  component: {
                    name: Routes.NewListingFunnel,
                    options: {
                      bottomTabs: {
                        ...BOTTOM_TABS_SETTINGS,
                      },
                      bottomTab: {
                        icon: Images.filledSellItem,
                        ...GENERAL_STYLING,
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            stack: {
              children: [
                {
                  component: {
                    name: Routes.ProfileNotificationsScreen,
                    id: 'notificationsTab',
                    options: {
                      bottomTabs: {
                        ...BOTTOM_TABS_SETTINGS,
                      },
                      bottomTab: {
                        icon: Images.bellTabSelectedIcon,
                        ...GENERAL_STYLING,
                        badge: formatBadgeCount(count),
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            stack: {
              children: [
                {
                  component: {
                    name: Routes.ProfileScreen,
                    options: {
                      bottomTabs: {
                        ...BOTTOM_TABS_SETTINGS,
                      },
                      bottomTab: {
                        icon: Images.unfilledProfile,
                        selectedIcon: Images.filledProfile,
                        iconInsets: GENERAL_STYLING.iconInsets,
                      },
                    },
                  },
                },
              ],
            },
          },
        ],
      },
    },
  });
  if (isBackgroundNotification) {
    Navigation.mergeOptions('BottomTabsId', {
      bottomTabs: {
        currentTabIndex: 3,
      },
    });
  }
}
