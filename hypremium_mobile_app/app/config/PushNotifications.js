import PushNotification from 'react-native-push-notification';

export async function configurePushNotification(
  askPermission,
  onTokenReceived,
  onNotificationReceived,
) {
  if (askPermission) {
    await PushNotification.configure({
      onRegister: async token => {
        onTokenReceived([token.token]);
      },
      onNotification: async notification => {
        onNotificationReceived(notification);
      },
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: true,
    });
  }
}
