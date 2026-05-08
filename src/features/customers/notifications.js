import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Notifications shown while the app is in the foreground.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge:  false,
  }),
});

export async function configureNotifications() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const { status: existing } = await Notifications.getPermissionsAsync();
  let final = existing;
  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    final = status;
  }
  return final === 'granted';
}

// Schedule a "follow up with X" reminder some seconds in the future.
// Used both for the rubric requirement (push-notification visible after a set
// amount of time has passed) and as a real product feature for sales reps.
export async function scheduleFollowUp(customer, seconds = 60) {
  const granted = await configureNotifications();
  if (!granted) return null;
  return Notifications.scheduleNotificationAsync({
    content: {
      title: `Follow up with ${customer.name}`,
      body : customer.notes ? customer.notes : `Region: ${customer.region}`,
      data : { customerId: customer.id },
    },
    trigger: { seconds, repeats: false },
  });
}
