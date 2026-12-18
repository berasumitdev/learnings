# App Notifications with Firebase: Complete Study Notes

> **Created:** 2026-12-18 · **Checked against:** the Firebase, Expo (SDK 58), Android and Apple docs in December 2026  
> **Examples in:** React Native with Expo on the phone, Node.js and PostgreSQL on the server. The ideas are the same in Kotlin, Swift, Flutter or Spring Boot.  
> **Tested:** the phone code type-checks against Expo SDK 58. The server code ran against a fake Google server that answers with each error, and the SQL on PostgreSQL 17.  
> **Related notes:** [React Native](https://github.com/berasumitdev/learnings/blob/main/REACT_NATIVE.md) · [Redis and its design patterns](https://github.com/berasumitdev/redis-design-patterns)

**How to read this doc**

A push notification looks like one line of code. In a real app it crosses your server, Google, Apple, the phone's battery saver and the user's settings, and it can stop at any of them. So every topic here answers:

1. **What problem does it solve?** What breaks without it.
2. **How does it work?** The rules and limits that decide what happens.
3. **What does it look like in real code?** Short code you can copy and change.
4. **What goes wrong?** The **Common mistakes** at the end of each topic.

Part 6 is the revision sheet: numbers, confusing pairs, a system design walkthrough and interview questions with hidden answers.

> **This area moves fast.** Firebase is replacing push tokens with installation IDs, and has a new Android message format in preview. Where something changed recently you'll see a **2026 note**.

## Contents

- **[Part 0: The Big Picture](#part-0-the-big-picture)**
  - [Three Kinds of Notification](#three-kinds-of-notification)
  - [The Journey of One Push](#the-journey-of-one-push)
  - [Words You Need](#words-you-need)
  - [Which Service Should Send It?](#which-service-should-send-it)
- **[Part 1: Setup](#part-1-setup)**
  - [The Firebase Project and Its Files](#the-firebase-project-and-its-files)
  - [Expo App Setup](#expo-app-setup)
- **[Part 2: On the Phone](#part-2-on-the-phone)**
  - [Asking for Permission](#asking-for-permission)
  - [Android Channels](#android-channels)
  - [Push Tokens](#push-tokens)
  - [From Tokens to Installation IDs](#from-tokens-to-installation-ids)
  - [While the App Is Open](#while-the-app-is-open)
  - [Opening the Right Screen on a Tap](#opening-the-right-screen-on-a-tap)
  - [Reminders Without a Server](#reminders-without-a-server)
  - [Running Code in the Background](#running-code-in-the-background)
  - [Images, Buttons and Badges](#images-buttons-and-badges)
- **[Part 3: On the Server](#part-3-on-the-server)**
  - [The Devices Table](#the-devices-table)
  - [Signing In to FCM](#signing-in-to-fcm)
  - [Anatomy of a Message](#anatomy-of-a-message)
  - [Sending to One User](#sending-to-one-user)
  - [The Outbox: Never Lose It, Never Block the User](#the-outbox-never-lose-it-never-block-the-user)
  - [Errors and Retries](#errors-and-retries)
  - [Sending to Many People](#sending-to-many-people)
  - [Right Words, Right Time](#right-words-right-time)
- **[Part 4: How Messages Behave](#part-4-how-messages-behave)**
  - [Notification, Data or Both](#notification-data-or-both)
  - [Priority and Battery](#priority-and-battery)
  - [Expiry and Replacing](#expiry-and-replacing)
  - [iPhone Rules (APNs)](#iphone-rules-apns)
  - [Web Push in Short](#web-push-in-short)
- **[Part 5: Running It for Real](#part-5-running-it-for-real)**
  - [Testing Tools](#testing-tools)
  - ["The Notification Never Came"](#the-notification-never-came)
  - [Measuring Delivery](#measuring-delivery)
  - [Security and Privacy](#security-and-privacy)
  - [Launch Checklist](#launch-checklist)
- **[Part 6: Revision Sheet](#part-6-revision-sheet)**
  - [Which Feature Do I Need?](#which-feature-do-i-need)
  - [Numbers to Remember](#numbers-to-remember)
  - [Commonly Confused Pairs](#commonly-confused-pairs)
  - [Decisions Worth Copying](#decisions-worth-copying)
  - [Design a Notification Service for 10 Million Users](#design-a-notification-service-for-10-million-users)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 0: The Big Picture

What a notification is, the path it takes, and who should send it.

## Three Kinds of Notification

**The problem:** "notification" means three different things, and each needs a different tool. An app that uses push for everything stops working properly the moment the phone is offline.

| Kind | Who starts it | Needs internet? | Example | Tool |
|---|---|---|---|---|
| **Local** | The app, scheduled on the phone | No | "Today: water the plants" at 7 am | `expo-notifications`, or the phone's own APIs |
| **Push** (remote) | Your server | Yes, when it arrives | "Your order was approved" | FCM and APNs |
| **In-app** | The app, while it's open | Only to load it | A red dot on the inbox icon | Your own screens |

**How to choose:**

- The phone already knows the time and the words → **local**.
- Only the server knows that something happened → **push**.
- The user must be able to find it again tomorrow → also keep it in an **in-app inbox**.

**The golden rule: a push is a hint, not a delivery.** It can come late, twice, out of order, or never. The app must show the right thing when it's opened, even if every push was lost. So a push says "something changed, look here", and the app loads the truth from your API.

### Common mistakes

- The only copy of something important is inside a push → store it on the server and show it in an inbox
- A daily reminder sent from the server → use a **local notification**: it works offline and costs the server nothing
- "We sent it, so they saw it" → sent, delivered, shown and opened are four different things

________________________________________________________________________________

## The Journey of One Push

**The problem:** when a push doesn't arrive, you can only fix it if you know every stop on the way.

```mermaid
sequenceDiagram
    participant App as App on the phone
    participant S as Your server
    participant F as Firebase (FCM)
    participant O as Google Play services / Apple (APNs)

    Note over App,F: Once, after sign-in
    App->>F: Give me an address for this install
    F-->>App: Push token
    App->>S: Save this token for user 7

    Note over S,O: Later, when something happens
    S->>F: Send: token, title, body, data
    F-->>S: 200 and a message name
    F->>O: Pass it on
    O->>App: Show it, even if the app is closed
    App->>S: User tapped it: load order 42
```

| Stop | What can go wrong there | How you find out |
|---|---|---|
| **Your server** | It never sent, or sent to an old token | Your own log, with the user, kind and result |
| **FCM** | Wrong project, bad message, too many messages | The HTTP answer: 400, 403, 404, 429 |
| **Google Play services / APNs** | Phone is off, message expired, APNs key is wrong | FCM reports; a 401 for a bad APNs key |
| **The phone** | No permission, channel muted, battery saver, app force-stopped | Only by looking at the phone |
| **Your app** | App is open and hides it, or the tap opens the wrong screen | Testing open, background and closed |

Two facts explain most of this picture:

- **Android:** Google Play services holds **one** connection to Google for all apps on the phone. That's why push is cheap on battery, and why phones without Google Play services never receive FCM messages.
- **iPhone:** only Apple's service (**APNs**) can reach an iPhone. FCM passes your message to APNs, using the APNs key you upload to Firebase.

### Common mistakes

- "FCM returned 200, so it was delivered" → 200 means FCM **accepted** it
- Testing only with the app open → test three states: **open, in the background, closed**

________________________________________________________________________________

## Words You Need

| Word | Meaning |
|---|---|
| **FCM** | Firebase Cloud Messaging, Google's free push service |
| **APNs** | Apple Push Notification service, the only way to reach an iPhone |
| **Push token** | The address of **one app install on one phone**. Not a user, not a phone |
| **FID** | Firebase installation ID, the new address that replaces the token |
| **Service account** | The server's identity at Google. Its key can message every user |
| **Payload** | The whole message: title, body and data. At most 4096 bytes |
| **Channel** | An Android category ("Order updates") the user can mute on its own |
| **TTL** | Time to live: how long FCM keeps trying when the phone is offline |
| **Collapse key** | A newer waiting message replaces an older one with the same key |
| **Tag** | A newer notification replaces an older one on the phone's screen (Android) |
| **Topic** | A name many phones subscribe to, such as `news` |
| **Doze** | Android's deep sleep when the phone lies still with the screen off |

________________________________________________________________________________

## Which Service Should Send It?

**The problem:** five services can send the same push. Picking one means deciding how much control you want and how many companies sit in the middle.

| Option | Good when | Watch out |
|---|---|---|
| **FCM directly** (HTTP v1 API or Admin SDK) | You want control and one provider for Android, iPhone and web | In Expo, iPhone tokens need care ([Push Tokens](#push-tokens)) |
| **Expo Push Service** | An Expo app that wants to ship this week. One token format for both phones, free | 600 messages a second for each project; you must read the **receipts** |
| **FCM for Android, APNs for iPhone** | You need Apple-only features and full control | Two senders to build and watch |
| **OneSignal, Braze and similar** | A marketing team writes and schedules messages itself | Monthly cost, and user data leaves your system |
| **Amazon SNS** | You're on AWS and fan out to many channels | Fewer push features than FCM itself |

**My pick:** Expo Push Service for a first version of an Expo app. FCM directly when notifications are part of the product and you want to own the pipeline. The rest of this doc uses FCM directly, because it teaches what the others hide.

**If you use the Expo Push Service,** remember: up to 100 messages in one request, a **ticket** means "Expo accepted it", and a **receipt** (ask about 15 minutes later, kept for 24 hours) means "Google or Apple accepted it". `DeviceNotRegistered` means delete the token.

________________________________________________________________________________

# Part 1: Setup

The files, the keys, and which of them are secret.

## The Firebase Project and Its Files

**The problem:** setup gives you several files that look alike. Mixing them up breaks the build, or leaks the power to message all your users.

| File | Where it goes | Secret? | What it does |
|---|---|---|---|
| `google-services.json` | Inside the Android build | No, it ships in every APK. Restrict its API key | Tells the app which Firebase project it belongs to |
| `GoogleService-Info.plist` | Inside the iPhone build | No, the same | The same for iPhone |
| **Service account key** (JSON) | **Server only** | **Yes** | Lets its holder send to every user |
| **APNs auth key** (`.p8`) | Uploaded to Firebase | **Yes** | Lets Firebase talk to Apple for you |

**Steps:**

1. Create a project in the Firebase console.
2. Add an **Android app** with the exact package name. Development, staging and production builds usually have different package names, so add each one. A single `google-services.json` can hold them all.
3. For iPhone, add an **iOS app**, then upload the `.p8` key in **Project settings → Cloud Messaging**.
4. For the server, open **Project settings → Service accounts → Generate new private key**. On Google Cloud you can skip the file and use the attached service account.
5. Give the server the key as a secret, for example a file path in `GOOGLE_APPLICATION_CREDENTIALS`.

### Common mistakes

- The service account key is in Git or inside the app → delete that key in the Google Cloud console and create a new one; removing the file from Git is not enough
- The app uses one Firebase project and the server another → `SENDER_ID_MISMATCH` (403)
- A tutorial uses a long "server key" starting with `AAAA` → that's the old API, shut down in 2024. Use **HTTP v1**

________________________________________________________________________________

## Expo App Setup

**The problem:** push needs native code and native files, so it can't work in plain JavaScript alone.

```js
// app.config.js
export default {
  expo: {
    name: 'Shop',
    slug: 'shop',
    android: {
      package: 'com.example.shop',
      googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? './google-services.json',
    },
    ios: { bundleIdentifier: 'com.example.shop' },
    plugins: [
      [
        'expo-notifications',
        {
          icon: './assets/notification-icon.png', // 96x96, white on a transparent background
          color: '#0a7cff', // Android tints the icon with this
          defaultChannel: 'updates', // used when a push names no channel
        },
      ],
    ],
  },
};
```

- **Use a development build,** not Expo Go. Since SDK 53, Expo Go can't receive remote push on Android. Local notifications still work there.
- **The icon must be white on transparent.** Android ignores the colours in it. A normal logo becomes a grey or white square.
- **Changing the plugin needs a new native build.** A JavaScript update can't change it.
- **Emulators work** if they have Google Play. iPhone simulators work with Xcode 14 or later.

### Common mistakes

- "It works in debug but the icon is a grey square" → the icon has a background colour
- Push works in staging and not in production → the production package name is missing in Firebase
- The build has no `google-services.json` → asking for a token throws. Catch it: the app must still run

________________________________________________________________________________

# Part 2: On the Phone

Permission, channels, the token, and what happens when the user taps.

## Asking for Permission

**The problem:** you get very few chances to ask. If you ask on the first screen, before the user knows why, they tap "Don't allow", and the system won't let you ask again.

| | Android 13 and later | Android 12 and earlier | iPhone |
|---|---|---|---|
| Default for a new install | **Off** until allowed | On | **Off** until allowed |
| How many times the system asks | Until it's refused **twice** | Never | **Once** |
| After that | Only the phone's settings | Phone's settings | Only the phone's settings |

```ts
// app/permission.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

/** Asks once for each install. After that the user changes it in the phone's settings. */
export async function askForPermission(): Promise<boolean> {
  const now = await Notifications.getPermissionsAsync();
  if (now.granted) return true;
  if (!now.canAskAgain || (await AsyncStorage.getItem('pushAsked'))) return false;

  await AsyncStorage.setItem('pushAsked', '1');
  return (await Notifications.requestPermissionsAsync()).granted;
}
```

**How to ask well:**

- **Ask at the moment it makes sense:** after the first order, not on the welcome screen.
- **Explain first on your own screen:** "Get a message when your order is approved". If the user says "Not now" there, you haven't used up the system's question.
- **Give a way back:** a switch in your settings that opens the phone's settings (`Linking.openSettings()`) when the system won't ask any more.
- **iPhone has a quiet option:** *provisional* permission shows no question. Notifications go silently to the Notification Center, with Keep and Turn Off buttons.

### Common mistakes

- On Android 13+ the question never appears → **create a channel first** ([Android Channels](#android-channels))
- Using the status to decide whether you asked already → on Android 13+ "never asked" can look the same as "denied", so **save your own flag**
- The app stops working without permission → Apple forbids it, and it's bad everywhere. Push is an extra

________________________________________________________________________________

## Android Channels

**The problem:** without channels, a user who is tired of your offers can only turn off **everything**, including "Your order is delayed". Since Android 8, every notification belongs to a channel, and the user controls each channel.

```ts
// app/channels.ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/** Call at every start, before asking for permission. Calling it again is safe. */
export async function createChannels() {
  if (Platform.OS !== 'android') return;

  await Notifications.setNotificationChannelAsync('updates', {
    name: 'Order updates',
    description: 'When your order is approved, sent or delayed',
    importance: Notifications.AndroidImportance.HIGH, // sound and a banner
  });
  await Notifications.setNotificationChannelAsync('reminders', {
    name: 'Reminders',
    importance: Notifications.AndroidImportance.DEFAULT, // sound, no banner
  });
}
```

| Importance | Sound | Banner on top | Use for |
|---|---|---|---|
| **HIGH** | Yes | Yes | Something the user is waiting for |
| **DEFAULT** | Yes | No | Reminders, normal news |
| **LOW** | No | No | "Upload finished" |
| **MIN** | No | No, and not in the status bar | Barely worth showing |

**The rule that surprises everyone:** once a channel exists, your code can change only its **name and description**. Importance, sound and vibration belong to the user. To change them, create a new channel with a new ID (`updates_v2`) and delete the old one.

**The name of the channel is shown to the user** in the phone's settings. Write it in their language, and call `createChannels()` again when the language changes.

**If a push names a channel that the app hasn't created,** FCM uses the default channel from the app's manifest (`defaultChannel` above).

### Common mistakes

- One channel called "Default" for everything → one channel for each **kind** of message
- "I changed the importance to HIGH and nothing happened" → it's fixed after creation; use a new channel ID
- Deleting and recreating channels to get around the user's choice → Android shows the number of deleted channels to the user

________________________________________________________________________________

## Push Tokens

**The problem:** the server needs an address for each phone, and that address can change or die at any time.

**What it is:** a token points to **one install of your app on one phone**. A user with two phones has two tokens. Two family members sharing a phone have one token, and it should follow whoever is signed in.

**Which call gives you what** (this trips up many Expo apps):

| Call | On Android | On iPhone | Where you can send it |
|---|---|---|---|
| `getDevicePushTokenAsync()` (Expo) | **FCM** token | **APNs** token | FCM for Android. On iPhone, only APNs directly |
| `getExpoPushTokenAsync()` (Expo) | Expo token | Expo token | Expo Push Service only |
| `getToken()` (React Native Firebase) | FCM token | **FCM** token | FCM for both |

So if your server sends through FCM and you also support iPhone, Expo's device token is the wrong kind there. Use React Native Firebase, the Expo Push Service, or send to APNs yourself.

**When a token changes or dies:** the app is reinstalled, its data is cleared, the phone is replaced, FCM renews it, or the Android app hasn't connected for **270 days**.

**What to do about it:** send the token after sign-in, again whenever it changes, and once in a while anyway. Firebase says once a month is a good balance, and more often than once a week brings nothing.

```ts
// app/register.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { api } from './api';

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** This install's own ID: made once, kept on the phone. */
async function installId() {
  const saved = await AsyncStorage.getItem('installId');
  if (saved) return saved;
  const id = Crypto.randomUUID();
  await AsyncStorage.setItem('installId', id);
  return id;
}

/** Tells the server about this phone, unless the server already knows (checked weekly). */
export async function registerPhone(userId: number, language: string, newToken?: string) {
  let token = newToken;
  try {
    token ??= (await Notifications.getDevicePushTokenAsync()).data as string;
  } catch {
    return; // no Firebase in this build, or no internet: try again at the next start
  }

  const last = JSON.parse((await AsyncStorage.getItem('pushSent')) ?? 'null');
  const same = last?.token === token && last.userId === userId && last.language === language;
  if (same && Date.now() - last.at < WEEK) return;

  const phone = { installId: await installId(), token, platform: Platform.OS, language };
  await api.put('/me/device', phone);
  const sent = { token, userId, language, at: Date.now() };
  await AsyncStorage.setItem('pushSent', JSON.stringify(sent));
}

/** At sign-out, while the user's session still works. */
export async function forgetPhone() {
  await AsyncStorage.removeItem('pushSent');
  await api.delete(`/me/device/${await installId()}`).catch(() => {}); // never block sign-out
}
```

Call it after sign-in, and listen for changes:

```ts
// app/listen.ts
import * as Notifications from 'expo-notifications';
import { registerPhone } from './register';

/** Start after sign-in. Returns the function that stops it. */
export function keepPhoneRegistered(userId: number, language: string) {
  registerPhone(userId, language).catch(() => {}); // offline: the next start tries again
  // Use the token the listener gives you. Expo warns against asking for it again in here.
  const sub = Notifications.addPushTokenListener((token) => {
    registerPhone(userId, language, token.data).catch(() => {});
  });
  return () => sub.remove();
}
```

### Common mistakes

- Forgetting the phone at sign-out → the next person on that phone gets the last person's messages
- Saving the token on the **user** row → a user has many phones. Use a **devices table**
- Sending Expo's iPhone device token to FCM → `INVALID_ARGUMENT`, because it's an APNs token
- Getting the token once at install and never again → it will change; keep it fresh

________________________________________________________________________________

## From Tokens to Installation IDs

> **2026 note:** Firebase is moving from registration tokens to **Firebase installation IDs (FIDs)**. The token APIs are marked deprecated on every platform. Tokens still work, and Firebase hasn't published an end date. New apps should start with FIDs.

**What changes:** the address of an install becomes its Firebase installation ID, the same ID that other Firebase services already use. The SDK keeps it fresh and tells your app when it changes, so there's less refresh code to write.

| | Old: token | New: installation ID |
|---|---|---|
| Ask for it | `getToken()` | `register()` |
| Receive it | returned, or `onNewToken` | always in the **`onRegistered`** callback |
| Remove it | `deleteToken()` | `unregister()` |
| Send to it | `"token": "..."` | `"fid": "..."` |
| Many at once | `tokens: [...]` | `fids: [...]` |

**Smallest SDK versions:** Android `firebase-messaging` 25.1.0, Apple 12.16.0, Node Admin SDK 14.1.0, Flutter `firebase_messaging` 17.0.0.

**You must switch it on:** Android needs this line in the manifest, iPhone needs `FirebaseMessagingInstallationIdEnabled` in `Info.plist`.

```xml
<meta-data android:name="firebase_messaging_installation_id_enabled" android:value="true" />
```

**How to move without losing anyone:**

1. Save the **kind** of address next to each address: `token` or `fid`.
2. Send old ones with `token` and new ones with `fid`.
3. Once an install registers with an FID, **its old token stops working** (`UNREGISTERED`). So delete the old token when the app reports its FID.

**React Native:** React Native Firebase has `register` and `onRegistered`, off until you enable them. Expo's `getDevicePushTokenAsync()` still returns a token.

**Also ending:** *device groups* (one address for all phones of a user) stop working after **29 September 2027**. Keep your own table instead, which you need anyway.

________________________________________________________________________________

## While the App Is Open

**The problem:** the user is already in your app when a push arrives. Should a banner cover what they're doing? The system leaves that choice to your app.

```ts
// app/foreground.ts
import * as Notifications from 'expo-notifications';

// Run once when the app's entry file loads, outside any component.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, // slide down from the top
    shouldShowList: true, // stay in the notification list
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
```

- You have **3 seconds** to answer. After that, the notification is shown.
- If you set no handler, SDK 58 shows the notification. Older SDKs did the opposite, so always set one.
- `shouldShowAlert` is the old name, now split into `shouldShowBanner` and `shouldShowList`.

**Also refresh the screen.** A push that arrives while the order screen is open should update the order:

```ts
// app/liveRefresh.ts
import * as Notifications from 'expo-notifications';

/** Calls `reload` when a push about this order arrives while the app is open. */
export function refreshOnPush(orderId: number, reload: () => void) {
  const sub = Notifications.addNotificationReceivedListener((notification) => {
    if (Number(notification.request.content.data?.id) === orderId) reload();
  });
  return () => sub.remove();
}
```

### Common mistakes

- "Push works, but not when the app is open" → the handler is missing or returns `false`
- Chat app shows a banner for the chat that's already open → check the data in the handler and return `false` for it

________________________________________________________________________________

## Opening the Right Screen on a Tap

**The problem:** the user taps "Your order was approved" and lands on the home screen. Now they have to search. A tap must open the thing the message was about, even when the app was closed.

**How it works:** put a screen name and an ID in `data`. When the user taps, the app reads them and navigates.

```ts
// app/useNotificationTaps.ts
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

type PushTrigger = { remoteMessage?: { data?: Record<string, string> } } | null;

/** The data of a tapped notification. On Android it can be in either of two places. */
function dataOf(response: Notifications.NotificationResponse): Record<string, unknown> {
  const { content, trigger } = response.notification.request;
  return { ...(trigger as PushTrigger)?.remoteMessage?.data, ...content.data };
}

/** Use once in the root layout. `ready` = signed in, and the first screen is showing. */
export function useNotificationTaps(ready: boolean) {
  const response = Notifications.useLastNotificationResponse();

  useEffect(() => {
    if (!ready || !response) return; // the tap waits until the app can open a screen
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;

    const data = dataOf(response);
    const id = Number(data.id);
    if (data.screen === 'order' && Number.isSafeInteger(id) && id > 0) {
      router.push({ pathname: '/order/[id]', params: { id: String(id) } });
    }
    Notifications.clearLastNotificationResponseAsync(); // done: don't open it again
  }, [ready, response]);
}
```

**Three details make it reliable:**

1. **The app was closed.** The tap starts the app. Signing in and loading take a moment, so wait for `ready` before navigating.
2. **Don't handle it twice.** The last tap stays stored until you clear it. Without that line, the order opens again later.
3. **Don't trust the data.** Check the screen name and the number, then load the order from the API. The API decides whether this user may see it.

### Common mistakes

- Tap works in the background but not from closed → you only listen for taps and never read the **last response**
- Putting the whole order in `data` → it's old by the time it's read, and limited to 4096 bytes. Send the ID
- Opening any URL found in `data` → allow only the screens you know

________________________________________________________________________________

## Reminders Without a Server

**The problem:** "Water the plants at 7 am tomorrow" needs no server. But if you schedule reminders and forget them, the user ticks the task today and still gets the reminder tomorrow.

**The idea: make the schedule match the data.** Each time the task list changes, work out which reminders *should* exist, compare them with what's scheduled, add the missing ones and cancel the rest.

```ts
// app/reminders.ts
import * as Notifications from 'expo-notifications';

export type Reminder = { day: string; title: string; body: string }; // day: 'YYYY-MM-DD'
const PREFIX = 'reminder:';

/** Makes the phone's schedule match `reminders`. Safe to call as often as you like. */
export async function syncReminders(reminders: Reminder[], hour = 7) {
  // The words are part of the ID, so a changed text becomes a new reminder.
  const wanted = new Map(reminders.map((r) => [`${PREFIX}${r.day}:${r.title}:${r.body}`, r]));

  for (const old of await Notifications.getAllScheduledNotificationsAsync()) {
    if (!old.identifier.startsWith(PREFIX)) continue; // not ours
    const stillWanted = wanted.delete(old.identifier); // true: already scheduled, nothing to do
    if (!stillWanted) await Notifications.cancelScheduledNotificationAsync(old.identifier);
  }

  for (const [identifier, r] of wanted) {
    const time = `${String(hour).padStart(2, '0')}:00:00`;
    const date = new Date(`${r.day}T${time}`); // in the phone's time zone
    if (date.getTime() <= Date.now()) continue;
    await Notifications.scheduleNotificationAsync({
      identifier,
      content: { title: r.title, body: r.body, data: { screen: 'today' } },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date,
        channelId: 'reminders',
      },
    });
  }
}

/** At sign-out, or when the user turns reminders off. */
export const cancelReminders = () => syncReminders([]);
```

**Limits to know:**

- **iPhone keeps only the 64 reminders that fire soonest** and drops the rest. Schedule the next two weeks, not the whole year.
- **Android may be a few minutes late.** Exact times need the "Alarms & reminders" permission, which Android 14 and later refuse by default for new installs. For most reminders, a few minutes don't matter.
- **In Doze,** Android lets an app fire this kind of alarm at most once every nine minutes.

### Common mistakes

- Scheduling again at every app start → the user gets the same reminder five times. Use your own IDs and compare
- Not cancelling at sign-out → the next user sees someone else's tasks
- Building the time in UTC → "7 am" must be the phone's 7 am

________________________________________________________________________________

## Running Code in the Background

**The problem:** sometimes you want the phone to refresh something quietly, with nothing to show.

```ts
// app/background.ts
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';

const TASK = 'background-push';

// Both lines must run when the app's entry file loads, outside any component.
TaskManager.defineTask<Notifications.NotificationTaskPayload>(TASK, async ({ data, error }) => {
  if (error || !data) return;
  // A few seconds of work: refresh a cache, then stop.
});
Notifications.registerTaskAsync(TASK);
```

The server sends only `data`, with no title or body. On iPhone it also needs `content-available: 1`, the push type `background` and priority 5.

**Don't build a feature on it.** The system may skip it at any time:

- Apple suggests **two or three an hour** at most, and gives the app 30 seconds.
- If the user swiped the app away on iPhone, the message is thrown away.
- If an Android app is force-stopped, it gets nothing until the user opens it again.

**Better design:** use it to make the app *faster* (data already there), never to make it *correct* (data only there).

________________________________________________________________________________

## Images, Buttons and Badges

| Feature | How | Remember |
|---|---|---|
| **Image** | `notification.image` with a public HTTPS link | At most 1 MB on Android. iPhone needs a *Notification Service Extension* and `mutable-content: 1` |
| **Buttons** ("Approve", "Reply") | `setNotificationCategoryAsync('order', [...])` in the app. In the message: `aps.category` for iPhone, `categoryId` inside `data` for Android | On Android the app must build the notification itself, so send it data-only, with `title` and `message` inside `data`. The tap arrives with its own `actionIdentifier` |
| **Badge** (number on the icon) | iPhone: `aps.badge` from the server. `setBadgeCountAsync(0)` clears it | The number is **the total**, not "+1". The server must know the unread count |
| **Grouping** | iPhone: `thread-id`. Android: groups, or the system groups by itself from four notifications | Ten messages from one chat should look like one |
| **Live progress** (delivery, taxi) | iPhone *Live Activities*, Android 16 *Live Updates* | Only for something happening now that the user started. Not for offers |

________________________________________________________________________________

# Part 3: On the Server

Store the phones, sign in to Google, send, and deal with failure.

## The Devices Table

**The problem:** tokens on the user row can't handle two phones, shared phones or dead tokens.

```sql
CREATE TABLE push_device (
  install_id    uuid PRIMARY KEY,               -- one row for each app install
  user_id       bigint      NOT NULL,           -- whoever is signed in on it now
  push_token    text        NOT NULL UNIQUE,
  platform      text        NOT NULL CHECK (platform IN ('android', 'ios')),
  language      text        NOT NULL DEFAULT 'en',
  updated_at    timestamptz NOT NULL DEFAULT now(),
  last_alert_on date                            -- for "at most one alert a day"
);
CREATE INDEX push_device_user ON push_device (user_id);
```

**Registering** (`PUT /me/device`) must work every time, whoever used the phone before:

```sql
BEGIN;
-- The same token under another install ID is an old row of this same phone.
DELETE FROM push_device WHERE push_token = $3 AND install_id <> $1;

INSERT INTO push_device (install_id, user_id, push_token, platform, language)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (install_id) DO UPDATE
SET user_id = EXCLUDED.user_id, push_token = EXCLUDED.push_token,
    platform = EXCLUDED.platform, language = EXCLUDED.language, updated_at = now();
COMMIT;
```

**A row leaves the table when:**

1. the user signs out (`DELETE` with **both** the install ID and the user ID, so nobody can remove another user's phone),
2. FCM says the token is gone,
3. the user deletes their account.

**Send only to phones with a live session.** If an admin blocks a user or their session expires, the phone never gets the chance to say goodbye. Join the sessions table when you pick phones.

### Common mistakes

- `user_id` comes from the request body → take it from the session, or anyone can receive anyone's messages
- Rows are only ever added → clean up on `UNREGISTERED`, or half of your sends go nowhere

________________________________________________________________________________

## Signing In to FCM

**The problem:** your server must prove to Google who it is. The HTTP v1 API doesn't accept a fixed key. It wants an **access token that lives one hour**.

```mermaid
sequenceDiagram
    participant S as Your server
    participant G as Google sign-in
    participant F as FCM
    S->>S: Sign a statement with the private key (a JWT)
    S->>G: Here is my signed statement
    G-->>S: Access token, valid for 1 hour
    S->>F: Send message (Bearer access token)
    Note over S,F: Keep the access token and reuse it
```

**In real projects, use the Admin SDK.** It does all of this:

```js
// server/admin.js
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';

initializeApp({ credential: applicationDefault() }); // reads GOOGLE_APPLICATION_CREDENTIALS

export const send = (message) => getMessaging().send(message);
```

**Write it once by hand to understand it.** This is the whole protocol, with no library:

```js
// server/fcm.js
import { createSign } from 'node:crypto';

const SCOPE = 'https://www.googleapis.com/auth/firebase.messaging';
const encode = (part) => Buffer.from(JSON.stringify(part)).toString('base64url');

/** `account` is the service account key file, parsed. Returns send(message). */
export function createFcm(account, { base = 'https://fcm.googleapis.com' } = {}) {
  let access = null; // { token, until }

  async function accessToken(renew = false) {
    if (!renew && access && Date.now() < access.until) return access.token;

    // 1. Sign a short statement with the private key.
    const now = Math.floor(Date.now() / 1000);
    const who = { iss: account.client_email, scope: SCOPE, aud: account.token_uri };
    const statement = [
      encode({ alg: 'RS256', typ: 'JWT' }),
      encode({ ...who, iat: now, exp: now + 3600 }),
    ].join('.');
    const signature = createSign('RSA-SHA256')
      .update(statement)
      .sign(account.private_key, 'base64url');

    // 2. Swap it for an access token.
    const res = await fetch(account.token_uri, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: `${statement}.${signature}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(`Google sign-in failed: ${res.status} ${body.error}`);

    // 3. Keep it until 5 minutes before it ends.
    access = { token: body.access_token, until: Date.now() + (body.expires_in - 300) * 1000 };
    return access.token;
  }

  const post = (message, token) =>
    fetch(`${base}/v1/projects/${account.project_id}/messages:send`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ message }),
      signal: AbortSignal.timeout(10_000),
    });

  /**
   * Returns { ok } when sent, { gone } to forget this phone, { retryAfterMs } to try later.
   * Throws when our message is wrong.
   */
  return async function send(message) {
    let res = await post(message, await accessToken());
    if (res.status === 401) {
      res = await post(message, await accessToken(true)); // sign in again, once
    }
    if (res.ok) return { ok: true };

    const { error } = await res.json().catch(() => ({}));
    const code = error?.details?.find((d) => d.errorCode)?.errorCode ?? error?.status;
    if (code === 'UNREGISTERED') return { gone: true };
    if (res.status === 429 || res.status >= 500) {
      const seconds = Number(res.headers.get('retry-after')) || (res.status === 429 ? 60 : 10);
      return { retryAfterMs: seconds * 1000 };
    }
    throw new Error(`FCM ${res.status} ${code}: ${error?.message}`);
  };
}
```

### Common mistakes

- Asking Google for a new access token for every message → keep it for the hour
- The server crashes at start without a key → let it start, save phones, and skip sending. Development and tests then need no secret
- The server's clock is wrong → the signed statement is rejected. Keep time sync on

________________________________________________________________________________

## Anatomy of a Message

```json
{
  "validate_only": false,
  "message": {
    "token": "the phone's push token",
    "notification": {
      "title": "Order approved",
      "body": "Order 42 is on its way."
    },
    "data": {
      "screen": "order",
      "id": "42"
    },
    "android": {
      "priority": "HIGH",
      "ttl": "3600s",
      "notification": { "channel_id": "updates", "tag": "order-42" }
    },
    "apns": {
      "headers": { "apns-collapse-id": "order-42" },
      "payload": { "aps": { "sound": "default", "thread-id": "orders" } }
    },
    "fcm_options": { "analytics_label": "order_approved" }
  }
}
```

`POST https://fcm.googleapis.com/v1/projects/PROJECT_ID/messages:send`

| Part | Read by | Rules |
|---|---|---|
| `token`, `fid`, `topic` or `condition` | FCM | Exactly **one** of them |
| `notification` | The phone's system, which shows it | Title and body for every platform |
| `data` | **Your app**, when tapped or received | **Every value is text.** Reserved keys: `from`, `message_type`, anything starting with `google.` or `gcm.` |
| `android` | Android only | `channel_id`, `tag`, `ttl`, `priority` |
| `apns` | iPhone only | Passed on to Apple as it is |
| `validate_only` | FCM | `true` checks the message and sends nothing. Great for tests |

**Size:** 4096 bytes for everything together. 2048 when you send to a topic.

### Common mistakes

- `"id": 42` in `data` → `INVALID_ARGUMENT`. Write `"42"`
- Channel name sent as `channelId` → in HTTP v1 it's **`channel_id`**. In the Node Admin SDK it's `channelId`

________________________________________________________________________________

## Sending to One User

**The problem:** a user has several phones, each perhaps in another language, and any of them can be dead. And a push that fails must never break the thing that caused it.

```js
// server/notify.js
const TEXT = {
  en: { approved: ['Order approved', 'Order {id} is on its way.'] },
  hi: { approved: ['ऑर्डर मंज़ूर', 'ऑर्डर {id} रास्ते में है।'] },
};
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

/** `devices` has forUser(userId) and forget(token). */
export function createNotifier({ send, devices, log = console }) {
  /** One message to every phone of the user. Returns how many got it, and when to retry. */
  return async function notify(userId, kind, values, { screen, channel = 'updates', tag }) {
    let sent = 0;
    let retryAfterMs = 0;
    for (const phone of await devices.forUser(userId)) {
      const [title, body] = (TEXT[phone.language] ?? TEXT.en)[kind];
      try {
        const result = await send({
          token: phone.push_token,
          notification: { title, body: fill(body, values) },
          // Expo reads the tag from here while the app is open.
          data: { screen, id: String(values.id), tag },
          android: { priority: 'HIGH', notification: { channel_id: channel, tag } },
          apns: { headers: { 'apns-collapse-id': tag }, payload: { aps: { sound: 'default' } } },
        });
        if (result.ok) sent += 1;
        if (result.gone) await devices.forget(phone.push_token);
        if (result.retryAfterMs) retryAfterMs = Math.max(retryAfterMs, result.retryAfterMs);
      } catch (err) {
        log.warn(`push to user ${userId} failed: ${err.message}`);
      }
    }
    return { sent, retryAfterMs };
  };
}
```

Use it like this: `await notify(7, 'approved', { id: 42 }, { screen: 'order', tag: 'order-42' })`.

**Why `tag` matters here:** if the same message goes out twice (and one day it will), the second one **replaces** the first on the screen. The user sees one notification, not two.

**Why the tag is there twice:** when the app is closed or in the background, Android shows the notification and uses `android.notification.tag`. When the app is open, Expo's library shows it, and it looks for `tag` inside `data`. Leave one out and replacing works only half the time.

### Common mistakes

- `await sendPush()` inside "approve order", without a try/catch → Firebase is down, so nobody can approve orders
- The same English text for everyone → save the app's language with the phone

________________________________________________________________________________

## The Outbox: Never Lose It, Never Block the User

**The problem:** you approve the order in the database, then send the push. Between the two, the server restarts. The order is approved and nobody is told. If you send first, the database may still fail, and you've announced something that didn't happen.

**The idea:** write the message into a table **in the same transaction** as the order. Either both are saved or neither is. A separate worker sends from that table.

```sql
CREATE TABLE push_outbox (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id   bigint      NOT NULL,
  kind      text        NOT NULL,
  payload   jsonb       NOT NULL,
  run_at    timestamptz NOT NULL DEFAULT now(),
  attempts  int         NOT NULL DEFAULT 0,
  done_at   timestamptz
);
CREATE INDEX push_outbox_due ON push_outbox (run_at) WHERE done_at IS NULL;
```

```sql
BEGIN;
UPDATE orders SET status = 'approved' WHERE id = 42;
INSERT INTO push_outbox (user_id, kind, payload) VALUES (7, 'approved', '{"id": 42}');
COMMIT;
```

**The worker** takes a batch. Several workers can run at once, because `SKIP LOCKED` makes each one skip rows another worker is taking:

```sql
UPDATE push_outbox
SET attempts = attempts + 1,
    run_at = now() + interval '2 minutes'   -- if this worker dies, the row comes back
WHERE id IN (
  SELECT id FROM push_outbox
  WHERE done_at IS NULL AND run_at <= now()
  ORDER BY run_at
  LIMIT 100
  FOR UPDATE SKIP LOCKED
)
RETURNING id, user_id, kind, payload, attempts;
```

After sending, set `done_at = now()`. If FCM asked you to wait, set `run_at` to that time. After too many attempts, set `done_at` as well and log it: an old "your taxi is here" is worse than none.

**This is at-least-once:** a worker can die after sending and before marking the row, so the message goes out again. That's fine, because the `tag` replaces the first one.

### Common mistakes

- Sending inside the web request → the user waits for Firebase
- A queue without a transaction → "approved" is saved and the message is lost, or the other way round
- Keeping rows forever → delete finished rows after a few days

________________________________________________________________________________

## Errors and Retries

**The problem:** some errors mean "try again", some mean "never again". Mixing them up loses messages or gets you throttled.

| HTTP | FCM code | Meaning | What to do |
|---|---|---|---|
| 400 | `INVALID_ARGUMENT` | Bad message, or a malformed token | Fix the message. Delete the token only if you're sure the message is right |
| 401 | `THIRD_PARTY_AUTH_ERROR` | Bad APNs key or web push key | Upload the right key. A plain 401 means your access token is old: sign in again once |
| 403 | `SENDER_ID_MISMATCH` | The token belongs to another Firebase project | Check `google-services.json` |
| **404** | **`UNREGISTERED`** | App removed, or token replaced or expired | **Delete the token** |
| 429 | `QUOTA_EXCEEDED` | Too many messages: for the project, the phone or the topic | Wait for `retry-after`, or 60 seconds, then double it |
| 500 | `INTERNAL` | A problem at Google | Wait 10 seconds, then double it |
| 503 | `UNAVAILABLE` | Google is overloaded | The same, and obey `retry-after` |

```js
// server/backoff.js
/** How long to wait before try number 1, 2, 3...: doubles each time, plus a random part. */
export function backoffMs(attempt, { first = 10_000, max = 30 * 60_000 } = {}) {
  const wait = Math.min(max, first * 2 ** (attempt - 1));
  return Math.round(wait + Math.random() * first);
}
```

- **Why the random part (jitter)?** If 10,000 messages fail together and all retry after exactly 10 seconds, they fail together again.
- **When to stop:** Firebase suggests about **60 minutes**. After that it's not a short problem.
- **Wait at least 10 seconds for an answer** before you treat a request as failed. Retrying too early sends the message twice.

### Common mistakes

- Retrying a 400 → the same mistake gives the same answer
- Deleting the token on **any** error → one Google outage and you've lost all your users' phones
- Retrying inside the web request with `sleep` → put the retry in the outbox (`run_at`)

________________________________________________________________________________

## Sending to Many People

**The problem:** "Tell everyone about the new feature" means a million messages, and a loop with `await` takes a day.

**Three ways:**

| Way | Limit | Use for |
|---|---|---|
| **Admin SDK in batches** (`sendEachForMulticast`) | 500 phones a call | Chosen users: you know who gets it |
| **Topic** (`"topic": "news"`) | One message, any number of phones | The same public text for everyone |
| **Your queue with several workers** | 600,000 messages a minute for each project | Personal text for each user |

```js
// server/broadcast.js
import { getMessaging } from 'firebase-admin/messaging';

/** One message to many phones, 500 at a time. Returns the tokens to delete. */
export async function sendToMany(tokens, message) {
  const gone = [];
  for (let i = 0; i < tokens.length; i += 500) {
    const batch = tokens.slice(i, i + 500);
    const result = await getMessaging().sendEachForMulticast({ ...message, tokens: batch });
    result.responses.forEach((r, n) => {
      if (r.error?.code === 'messaging/registration-token-not-registered') gone.push(batch[n]);
    });
  }
  return gone;
}
```

**Topics in practice:**

- A phone can follow at most **2,000 topics**. You can subscribe 1,000 phones in one call.
- Combine topics with a condition: `"'news' in topics && 'hindi' in topics"`.
- They're built for volume, not speed, and the message is at most 2048 bytes.
- **Topics are not private.** Never use a topic like `user-7` for personal messages.

**Be gentle with Google and with your own API:**

- Speed up slowly: reach full speed over at least **60 seconds**.
- Don't send exactly on the hour. Everybody does. Firebase asks you to stay 2 minutes away from :00, :15, :30 and :45.
- A million people opening your app at the same second hits **your** API. Spread the send over 10 to 30 minutes.

### Common mistakes

- Calling `sendEachForMulticast` with 5,000 tokens → the limit is 500
- Checking only that the call worked → the call succeeds even if every phone failed. Read `responses`

________________________________________________________________________________

## Right Words, Right Time

**The problem:** the user doesn't uninstall because one push failed. They uninstall because of the fifth one at 3 am.

| Rule | How to build it |
|---|---|
| **In the user's language** | Save the app's language with the phone. Keep texts on the server, with a fallback language |
| **At most one a day** | Save the **date in the user's time zone** when you sent it (`last_alert_on`). "Today" in India starts at 18:30 UTC the day before |
| **Not at night** | Work out the user's local hour. Hold it until morning unless it's urgent |
| **The user decides** | A switch for each kind in the app, and one channel for each kind |
| **Only if still true** | Check again just before sending. The task may be done by now |
| **Short** | Put the important words first: the phone cuts the rest. Around 40 characters for the title, 100 for the body |

**Claim the day before you send,** so two workers can't both send today's alert:

```sql
UPDATE push_device SET last_alert_on = '2026-12-18'
WHERE user_id = 7 AND last_alert_on IS DISTINCT FROM '2026-12-18'
RETURNING push_token, language;   -- no rows: someone already sent it
```

### Common mistakes

- Using the server's date for "today" → a user in another time zone gets two alerts, or none
- Marketing mixed into the "Order updates" channel → users mute it and miss their orders

________________________________________________________________________________

# Part 4: How Messages Behave

The rules Google and Apple apply after your server has done everything right.

## Notification, Data or Both

**The problem:** the same push behaves differently depending on what's inside it and whether the app is open. This causes most "works on my phone" bugs.

**On Android:**

| Message contains | App open | App in the background or closed |
|---|---|---|
| `notification` | Your code decides | **The system shows it.** Your code doesn't run |
| `data` | Your code runs | Your code runs, if the phone allows it |
| **Both** | Your code gets both | The system shows it, and `data` comes with the **tap** |

**On iPhone:** the same for `notification` and both. `data` alone is a *background* push, which Apple may delay or drop.

**What to use:** **both**, almost always. `notification` makes sure something is shown even when your app can't run. `data` says where the tap goes.

**When `data` alone makes sense:** the app must build the notification itself, for example to decrypt a chat message on the phone. Know the price: it's less reliable.

________________________________________________________________________________

## Priority and Battery

**The problem:** a phone in Doze sleeps deeply to save battery. Your message has to say whether it's worth waking it.

| Priority | On Android | Use for |
|---|---|---|
| **HIGH** | Delivered at once, wakes the phone from Doze | Something the user should see now |
| **NORMAL** | Waits until the phone wakes up | Background refresh, "nice to know" |

- If you don't say, `notification` messages are sent as HIGH and `data` messages as NORMAL.
- **Don't cheat.** FCM looks at the last **7 days**. If your HIGH messages don't end in a notification the user can see, it lowers them to NORMAL.
- To check on Android, compare `getPriority()` (what arrived) with `getOriginalPriority()` (what you sent).

**Two more things stop messages:**

- **Force stop:** if the user force-stops the app in settings, it gets nothing until they open it again.
- **Battery savers by phone makers:** some brands stop apps far more strictly than Google does. You can't fix that in code. A help page that shows users the setting does help.

> **2026 note:** Firebase has a new Android format in preview, **`android_v2`**. Instead of a priority you say what the message *is*: `remote_notification` (the user sees it, sent at once) or `background_sync` (quiet, may wait). It needs an early-access SDK today, so learn the idea and wait for the release before using it.

________________________________________________________________________________

## Expiry and Replacing

**The problem:** the phone was off for a day. Now it shows "Your taxi is here" from yesterday, and five old versions of the same order.

**Expiry (TTL):**

- FCM keeps a message for up to **4 weeks**, which is also the default.
- Set it to how long the message is **true**: a taxi 5 minutes, a delivery today a few hours.
- `"ttl": "0s"` means now or never.
- On iPhone it's the header `apns-expiration`: a time in Unix seconds, where `0` means now or never.

**Replacing:**

| Where the old one is | Android | iPhone |
|---|---|---|
| Still waiting at FCM or Apple | `collapse_key` | `apns-collapse-id` |
| Already on the screen | `tag` (with Expo, also inside `data`) | `apns-collapse-id` |

**Two rules that surprise people:**

1. **Messages with a `notification` part always collapse while they wait.** If the phone is off and you send three different ones, it may get only the last. That's another reason for an in-app inbox.
2. **Data-only messages without a `collapse_key` don't collapse, but only 100 can wait.** With more than that, FCM throws **all** of them away and the app gets `onDeletedMessages` (Expo: `addNotificationsDroppedListener`). The right answer is a full refresh from your API.

### Common mistakes

- No TTL on messages that expire → yesterday's taxi
- Using the order's status in the tag (`order-42-approved`) → then "approved" and "sent" both stay. Use `order-42`

________________________________________________________________________________

## iPhone Rules (APNs)

You rarely call Apple directly when FCM does it, but its rules still apply, and the `apns` part of your message is passed on as it is.

| Setting | Values | Remember |
|---|---|---|
| `apns-push-type` | `alert`, `background`, `liveactivity`, `voip` and others | Must match the content |
| `apns-priority` | `10` now, `5` when it suits the battery, `1` never wakes the phone | Background pushes **must** use 5 |
| `apns-collapse-id` | Up to 64 bytes | Replaces the older one |
| `interruption-level` | `passive`, `active`, `time-sensitive`, `critical` | See below |
| `mutable-content: 1` | Lets an extension change the message before it's shown | For images and decryption |

**Interruption levels:**

- **passive:** goes into the list, no sound, screen stays dark.
- **active:** the normal one.
- **time-sensitive:** breaks through Focus and the notification summary. Only for things that need attention now.
- **critical:** sounds even in Do Not Disturb. Apple must approve your app for it (health, safety).

**If you do talk to APNs yourself:**

- Sign in with a JWT (algorithm ES256, made with the `.p8` key). Renew it every **20 to 60 minutes**: more often is refused, older is refused.
- **410 `Unregistered`** means delete the token, like FCM's 404.
- Development builds use `api.sandbox.push.apple.com` and live builds `api.push.apple.com`. A token from one fails on the other with `BadDeviceToken`.

________________________________________________________________________________

## Web Push in Short

- The browser needs a **service worker**, a small script that runs even when your page is closed. With Firebase it's called `firebase-messaging-sw.js`.
- Your site has a **VAPID key pair** that proves the pushes come from you.
- Ask for permission only after a click. Some browsers refuse a page that asks at once.
- **On iPhone and iPad** it works only if the user added your site to the Home Screen (iOS 16.4 and later).

________________________________________________________________________________

# Part 5: Running It for Real

Test it, find out why it didn't arrive, measure it, and keep it safe.

## Testing Tools

| Tool | What it's good for |
|---|---|
| **Firebase console → Messaging → Send test message** | Paste one token. Proves the phone and Firebase work, without your server |
| `"validate_only": true` | FCM checks your message and sends nothing |
| An admin page in your own app | "Send a test to this user" shows how many phones got it. You'll use it every week |
| `adb shell dumpsys notification` | Lists the app's channels and what's showing |
| `adb shell dumpsys deviceidle force-idle` | Puts the phone into Doze. `unforce` wakes it |
| `adb shell am force-stop com.example.shop` | Shows what force stop does to push |
| `xcrun simctl push booted com.example.shop push.apns` | Sends a JSON file to an iPhone simulator |

**What to test automatically:** give your sender a fake `fetch` or a fake FCM server, and check: the right language, an `UNREGISTERED` token gets deleted, a 503 is retried, and a failed push doesn't fail the order.

**What to test by hand, on a real phone:** permission refused, app open / background / closed, phone offline for an hour, sign out and sign in as someone else.

________________________________________________________________________________

## "The Notification Never Came"

Go through it in this order. Each step takes a minute and halves the problem.

1. **Did your server try?** Look in your log for the user and the kind. No line: the bug is before sending.
2. **What did FCM answer?** 404: old token. 403: wrong project. 400: bad message. 200: go on.
3. **Does the console's test message arrive** on this phone, with this token? Yes: your message is the problem. No: the phone or the setup is.
4. **Is it allowed?** Phone settings → the app → Notifications. Is the app on? Is this **channel** on?
5. **Is the app open?** Then your own handler may hide it.
6. **Was the app force-stopped,** or is a battery saver active?
7. **Did the phone have internet,** and was the message still valid (TTL)?
8. **iPhone only:** is the APNs key uploaded, for the right team? Development or live token?
9. **Emulator only:** does it have Google Play?

### Common causes

| What you see | Usual cause |
|---|---|
| Works in the background, not when open | No notification handler |
| Works when open, not when closed | Data-only message |
| Works on your phone, not on the user's | Permission, or a battery saver |
| Stopped after a reinstall | The new token never reached the server |
| Silent, no banner | Channel importance is DEFAULT or LOW |
| Grey square instead of the icon | The icon isn't white on transparent |
| iPhone gets nothing, Android works | APNs key missing, or an APNs token sent to FCM |
| Arrives hours late | NORMAL priority, and the phone was in Doze |

________________________________________________________________________________

## Measuring Delivery

| Word | Means | Where you see it |
|---|---|---|
| **Sent** | FCM accepted it | Your log |
| **Received** | It reached the app's SDK (Android) | Firebase console → Messaging → Reports |
| **Shown** | The system displayed it in the background (Android) | Reports, as *impressions* |
| **Opened** | The user tapped it | Reports, or better: your own event |

- Give each kind a label (`fcm_options.analytics_label`), so "offers" and "order updates" are counted separately.
- The **FCM Data API** explains losses on Android: expired, too many waiting, phone inactive.
- The numbers can be a day old, or older. They're for trends, not for finding one lost message.
- **The number that matters** is how many people still allow notifications. If it drops after a campaign, the campaign was too much.

________________________________________________________________________________

## Security and Privacy

- **The service account key can message every user.** Server only, in a secret store, replaced if it ever leaks.
- **Anyone near the phone can read a notification.** No passwords, codes, health or money details in the text. Say "You have a new message" and show the rest inside the app.
- **Google and Apple carry your text.** If it's really private, send only an ID, or encrypt it and decrypt on the phone.
- **A tap is not a permission.** The API checks again whether this user may see order 42.
- **A token is personal data** when it's linked to a user. Delete it at sign-out and with the account.
- **Ask before marketing.** Apple's rule 4.5.4: no promotions without a clear opt-in in your app, and an easy way out.
- **Android 15 and later** hide messages with one-time codes from other apps that read notifications.

________________________________________________________________________________

## Launch Checklist

**Phone**

- [ ] Channels are created before permission is asked, with names in the user's language
- [ ] Permission is asked once, at a good moment, after your own explanation
- [ ] The token is sent after sign-in and when it changes, and removed at sign-out
- [ ] A tap opens the right screen: app open, in the background and closed
- [ ] The icon is white on transparent
- [ ] Reminders are cancelled at sign-out

**Server**

- [ ] One row for each install, and the user comes from the session
- [ ] `UNREGISTERED` deletes the token, and nothing else does
- [ ] 429 and 5xx are retried later with backoff, outside the web request
- [ ] A failed push never fails the main action
- [ ] TTL and `tag` are set for each kind
- [ ] The key is in the secret store, and the server starts without it

**People**

- [ ] Every kind has a switch, and marketing is opt-in
- [ ] Nothing private on the lock screen
- [ ] No pushes at night, and a daily limit
- [ ] Everything important is also in the in-app inbox

________________________________________________________________________________

# Part 6: Revision Sheet

Fast lookup for the day before an interview.

## Which Feature Do I Need?

| If you want... | Use |
|---|---|
| A reminder that works offline | **Local notification** |
| Users to mute offers but keep order updates | **Android channels** |
| A newer message to replace the one on the screen | **`tag`** (Android), **`apns-collapse-id`** (iPhone) |
| Old messages not to show up after the phone was off | **TTL** |
| The tap to open the right screen | **`data`** with a screen and an ID |
| To wake a sleeping phone | **HIGH priority** (and show something) |
| The same public news for everyone | **Topic** |
| To never lose a message when the server restarts | **Outbox table** |
| Duplicates to be harmless | The same **`tag`** every time |
| To know which tokens are dead | FCM's **`UNREGISTERED`** (404) |
| To break through Focus on iPhone | **`interruption-level: time-sensitive`** |
| To test a message without sending it | **`validate_only`** |

________________________________________________________________________________

## Numbers to Remember

| What | Number |
|---|---|
| Message size | **4096 bytes**, 2048 for a topic |
| Longest and default TTL | **4 weeks** (2,419,200 seconds) |
| Messages a minute for each Firebase project | **600,000** (default) |
| To one Android phone | 240 a minute, 5,000 an hour |
| Phones in one `sendEachForMulticast` call | **500** |
| Topics for each app install | 2,000 |
| Waiting data messages before all are dropped | 100 |
| Different collapse keys waiting for one phone | 4 |
| An unused Android token expires after | **270 days** |
| FCM access token lives | 1 hour |
| Wait before retrying: 429 / 5xx | 60 seconds / 10 seconds, then double |
| Image on Android | 1 MB |
| Time to answer the foreground handler (Expo) | 3 seconds |
| Scheduled local notifications on iPhone | **64** |
| Background pushes on iPhone | 2 or 3 an hour |
| APNs sign-in token | renew every 20 to 60 minutes |
| Expo Push Service | 100 messages a request, 600 a second |

________________________________________________________________________________

## Commonly Confused Pairs

| Pair | The difference |
|---|---|
| **Local vs push** | The phone starts it / the server starts it |
| **`notification` vs `data`** | The system shows it / your app reads it |
| **`collapse_key` vs `tag`** | Replaces while waiting at FCM / replaces on the screen |
| **Priority vs importance** | How fast FCM delivers it / how loudly the channel shows it |
| **Token vs user** | One install on one phone / a person with several phones |
| **FCM token vs APNs token** | FCM accepts it / only Apple accepts it |
| **`google-services.json` vs service account key** | In the app, not secret / on the server, very secret |
| **Sent vs delivered** | FCM accepted it / the phone has it |
| **Expo ticket vs receipt** | Expo accepted it / Google or Apple accepted it |
| **Topic vs device list** | Public, huge, not private / exactly the people you choose |
| **Force stop vs closed** | No push until it's opened again / push still works |

________________________________________________________________________________

## Decisions Worth Copying

Choices I made in a real app with four languages, and why:

1. **One row for each app install.** The phone follows whoever signed in last, and sign-out removes it.
2. **Only phones with a live session get anything.** A blocked user stops receiving at once.
3. **The server writes the text,** in the language saved with the phone. Changing a word needs no app release.
4. **One channel for each kind,** named in the user's language.
5. **Task reminders live on the phone.** They work without internet, and follow the task list when it changes.
6. **A `tag` for each thing** (an order, a request), so a newer update replaces the older one.
7. **At most one weather alert a day,** stored as the local date.
8. **A failed push is logged and never thrown.** The approval goes through even when Firebase is down.
9. **No key, no crash.** Without credentials, phones still register and nothing is sent.
10. **A "send test" button for admins.** It shows how many phones got it, and whether the user turned notifications off.

________________________________________________________________________________

## Design a Notification Service for 10 Million Users

A favourite system design question. Here's an answer in five steps.

**1. Ask first.** Which channels: push, SMS, email? How fast: an OTP in seconds, a campaign in an hour? May a message be lost? May it arrive twice? Can users switch kinds off?

**2. Do the numbers.**

- 10 million users, about 1.2 phones each → 12 million device rows. At about 500 bytes each that's 6 GB: one database is enough.
- A campaign to everyone at FCM's default 600,000 a minute → 12,000,000 / 600,000 = **20 minutes**. So a campaign is a background job, and urgent messages must not wait behind it.
- Daily messages, 5 for each user → 50 million a day, about 580 a second on average, perhaps 5 to 10 times that at peak.

**3. Draw it.**

```mermaid
flowchart LR
    A[Order service] -->|event| Q1[(Urgent queue)]
    B[Campaign tool] -->|jobs| Q2[(Bulk queue)]
    Q1 --> W[Notification service]
    Q2 --> W
    W --> P[(Preferences, devices, templates)]
    W --> D[(Already-sent keys)]
    W --> PQ[(Push queue)]
    W --> SQ[(SMS queue)]
    W --> EQ[(Email queue)]
    PQ --> PW[Push workers] --> FCM[FCM / APNs]
    SQ --> SW[SMS workers] --> S[SMS provider]
    EQ --> EW[Email workers] --> E[Email provider]
    PW -->|dead tokens| P
```

**4. Explain the important choices.**

| Choice | Why |
|---|---|
| **Outbox** in the order service | The event is never lost, and never sent for an order that failed |
| **Separate urgent and bulk queues** | An OTP never waits behind 12 million offers |
| **One queue for each channel** | When the SMS provider is down, push keeps working |
| **Idempotency key** for each message and user | Retries don't send twice |
| **Preferences checked in one place** | Nobody can forget to respect "no marketing" |
| **Rate limit** for each user and each provider | Protects people from spam, and you from 429 |
| **Retry with backoff, then a dead-letter queue** | One bad message never blocks the rest |

**5. Say what you'd watch.** Queue length and age of the oldest message, share of 4xx and 5xx, dead tokens a day, time from event to "accepted by FCM", and the share of users who still allow notifications.

________________________________________________________________________________

## Interview Questions

Answer aloud first, then open the answer.

**1. Walk me through what happens from "order approved" to a banner on the phone.**

<details>
<summary>Show answer</summary>

The order service saves the new status and an outbox row in one transaction. A worker takes the row, finds the user's phones, picks the text in each phone's language and posts one message for each token to FCM with an OAuth access token. FCM accepts it (200) and delivers it through Google Play services on Android, or passes it to APNs for iPhone. If the app is in the background or closed, the system shows it in the channel named in the message. The tap opens the app with the `data`, and the app loads the order from the API.

Review: [The Journey of One Push](#the-journey-of-one-push)

</details>

**2. FCM returned 200, and the user got nothing. Why?**

<details>
<summary>Show answer</summary>

200 means accepted, not delivered. The phone may be offline until the TTL ends, notifications or that channel may be off, the app may be force-stopped, a battery saver may block it, the app may be open with a handler that hides it, or a data-only message was delayed by Doze.

Review: ["The Notification Never Came"](#the-notification-never-came)

</details>

**3. How do you handle a user with three phones, and a phone shared by two users?**

<details>
<summary>Show answer</summary>

A devices table with one row for each app **install**, not for each user. Three phones are three rows with the same user. On a shared phone, the row's user changes to whoever signs in, and sign-out deletes it. The user ID always comes from the session.

Review: [The Devices Table](#the-devices-table)

</details>

**4. When do you delete a token, and when not?**

<details>
<summary>Show answer</summary>

Delete it at sign-out, when the account is deleted, and when FCM answers `UNREGISTERED` (404). Don't delete it on 429, 500 or 503, which are temporary. Be careful with `INVALID_ARGUMENT` (400): it can also mean that your message is wrong.

Review: [Errors and Retries](#errors-and-retries)

</details>

**5. What's the difference between a notification message and a data message?**

<details>
<summary>Show answer</summary>

A `notification` is shown by the system when the app isn't open, even if your code can't run. `data` goes to your code, which the phone may delay or skip. Send both: the first guarantees something visible, the second says where the tap goes.

Review: [Notification, Data or Both](#notification-data-or-both)

</details>

**6. How do you make sure a message is neither lost nor sent twice?**

<details>
<summary>Show answer</summary>

Not lost: an outbox row in the same transaction as the change, and a worker that retries. Sent twice can't be fully prevented, because a worker can die between sending and marking the row. So make duplicates harmless: the same `tag` and `apns-collapse-id` replace the first one, and an idempotency key stops most repeats earlier.

Review: [The Outbox](#the-outbox-never-lose-it-never-block-the-user)

</details>

**7. `collapse_key` or `tag`: which one, and when?**

<details>
<summary>Show answer</summary>

`collapse_key` works at FCM while the phone is offline: only the newest waiting message is delivered. `tag` works on the phone: a new notification replaces the one on the screen. For an order's status, use the same `tag` every time. On iPhone, `apns-collapse-id` does both.

Review: [Expiry and Replacing](#expiry-and-replacing)

</details>

**8. A campaign goes to 5 million users at 9:00. What can go wrong?**

<details>
<summary>Show answer</summary>

FCM's default limit of 600,000 a minute means it takes over 8 minutes, and starting at full speed on the hour brings 429 errors. Urgent messages wait behind the campaign if they share a queue. And millions of people open the app together and hit your own API. So: a separate bulk queue, a slow ramp-up, start at 9:04, spread over 20 to 30 minutes, and cache what people will open.

Review: [Sending to Many People](#sending-to-many-people)

</details>

**9. Why shouldn't every message be HIGH priority?**

<details>
<summary>Show answer</summary>

HIGH wakes a sleeping phone and costs battery. FCM watches the last 7 days, and if HIGH messages don't lead to something the user sees, it lowers them to NORMAL. Then your truly urgent ones are late as well.

Review: [Priority and Battery](#priority-and-battery)

</details>

**10. Why must the app work without push?**

<details>
<summary>Show answer</summary>

Push is best effort: no permission, no internet, expired, battery saver, collapsed messages. Apple also forbids making it a requirement. So the server keeps the truth, the app loads it when opened, and an inbox keeps important messages.

Review: [Three Kinds of Notification](#three-kinds-of-notification)

</details>

**11. How would you send "at most one weather alert a day" to users in many time zones?**

<details>
<summary>Show answer</summary>

Run a job every hour and pick users for whom it's morning now. "Today" is the date in the **user's** time zone. Claim the day first with an update that only succeeds if `last_alert_on` isn't today, then send. Two workers can't both win that update.

Review: [Right Words, Right Time](#right-words-right-time)

</details>

**12. What changes with Firebase installation IDs?**

<details>
<summary>Show answer</summary>

The address of an install becomes the FID. The app calls `register()` and gets the FID in `onRegistered`, and the server sends to `fid` instead of `token`. After an install registers with its FID, its old token returns `UNREGISTERED`. During the move you store the kind of each address and send to both kinds.

Review: [From Tokens to Installation IDs](#from-tokens-to-installation-ids)

</details>

________________________________________________________________________________

**Sources** (read in December 2026): [FCM documentation](https://firebase.google.com/docs/cloud-messaging) · [Managing tokens and FIDs](https://firebase.google.com/docs/cloud-messaging/manage-tokens) · [Moving from tokens to FIDs](https://firebase.google.com/docs/cloud-messaging/migrate/tokens-to-fids) · [Quotas](https://firebase.google.com/docs/cloud-messaging/throttling-and-quotas) · [Error codes](https://firebase.google.com/docs/cloud-messaging/error-codes) · [Expo notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) · [Android notification permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) · [Android channels](https://developer.android.com/develop/ui/views/notifications/channels) · [Apple: sending to APNs](https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns)
