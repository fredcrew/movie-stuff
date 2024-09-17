import { messaging } from "./firebase-admin";

export async function sendPushNotification(expoPushToken, body, title) {
  const message = {
    to: expoPushToken,
    sound: "default",
    title,
    body,
    data: {},
  };

  try {
    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });
  } catch (error) {
    console.error("Error sending notification:", error);
  }
}

// import { messaging } from "./firebase-admin";

// export async function sendPushNotification(fcmToken, body, title) {
//   const message = {
//     token: fcmToken, // Use the FCM token here
//     notification: {
//       title, // Notification title
//       body, // Notification body
//     },
//     android: {
//       priority: "high", // Set priority for Android notifications
//       notification: {
//         sound: "default", // Ensure sound is played on Android
//       },
//     },
//   };

//   try {
//     // Use Firebase Admin SDK to send the notification
//     const response = await messaging.send(message);
//     console.log("Successfully sent message:", response);
//   } catch (error) {
//     console.error("Error sending notification:", error);
//   }
// }
