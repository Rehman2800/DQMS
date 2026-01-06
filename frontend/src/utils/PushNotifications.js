import { messaging } from "../lib/firebase.js";
import { getToken } from "firebase/messaging";
import axios from "axios";

export const setupSDKAndGetToken = async (userId) => {
  try {
    // 1. Request Permission
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.log("Permission not granted for notifications.");
      return;
    }

    // 2. Get FCM Token
    const token = await getToken(messaging, {
      vapidKey: "BPBfO27LtbFO1X7OlldZ2pyGmkna-sGkmUZc6E-B9bkE3tpLqD-gD33rEDIPszyzBo1NV79anBjjJ7HKfLWDCSw",
      serviceWorkerRegistration: await navigator.serviceWorker.register('/firebase-messaging-sw.js')
    });

    if (token) {
      // 3. Send to Laravel (Using your specific user_id logic)
      await axios.post("http://localhost:8000/api/fcm-token", {
        token: token,
        user_id: userId,
      });
      console.log("Token saved to Laravel successfully");
    }
  } catch (error) {
    console.error("Error setting up notifications:", error);
  }
};
