import { NativeEventEmitter, NativeModules, Platform } from 'react-native';
import type {
  InitializeParams,
  EventProperties,
  UserProperties,
  NotificationClickListener,
  OSNotificationClickEvent,
  InAppMessageEventListener,
  InAppMessageSubscription,
} from './types';
import EventReceiver from './events/EventReceiver';
import { EventNames } from './constants';

export type * from './types';

const LINKING_ERROR =
  `The package 'notifly-sdk' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

// @ts-expect-error
const isTurboModuleEnabled = global.__turboModuleProxy != null;

const NotiflyReactNativeSdkModule = isTurboModuleEnabled
  ? require('./NativeNotiflyReactNativeSdk').default
  : NativeModules.NotiflyReactNativeSdk;

const NotiflyReactNativeSdk = NotiflyReactNativeSdkModule
  ? NotiflyReactNativeSdkModule
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

const eventReceiver =
  NotiflyReactNativeSdkModule && Platform.OS === 'android'
    ? new EventReceiver(NotiflyReactNativeSdkModule)
    : null;

let isNativeNotificationClickListenerRegistered = false;

export function initialize({
  projectId,
  username,
}: InitializeParams): Promise<void> {
  // The native bridge still expects a nonempty third argument.
  return NotiflyReactNativeSdk.initialize(projectId, username, username);
}

export function setUserId(userId: string | null | undefined): Promise<void> {
  return NotiflyReactNativeSdk.setUserId(userId);
}

export async function getNotiflyUserId(): Promise<string | null> {
  return (await NotiflyReactNativeSdk.getNotiflyUserId()) ?? null;
}

export function setUserProperties(properties: UserProperties): Promise<void> {
  const isIOS = Platform.OS === 'ios';
  if (isIOS) {
    return NotiflyReactNativeSdk.setUserProperties(JSON.stringify(properties));
  } else {
    return NotiflyReactNativeSdk.setUserProperties(properties);
  }
}

export function setEmail(email: string): Promise<void> {
  return NotiflyReactNativeSdk.setEmail(email);
}

export function setPhoneNumber(phoneNumber: string): Promise<void> {
  return NotiflyReactNativeSdk.setPhoneNumber(phoneNumber);
}

export function setTimezone(timezone: string): Promise<void> {
  return NotiflyReactNativeSdk.setTimezone(timezone);
}

/**
 * Controls uploads for subsequent custom events. Local in-app triggers and
 * SDK-generated events stay active. Uploads default to enabled on each launch.
 */
export function setEventLoggingEnabled(enabled: boolean): Promise<void> {
  return NotiflyReactNativeSdk.setEventLoggingEnabled(enabled);
}

export function trackEvent(
  eventName: string,
  eventParams: EventProperties | null | undefined = undefined,
  segmentationEventParamKeys: string[] | undefined | null = null
): Promise<void> {
  if (eventParams && Platform.OS === 'ios') {
    return NotiflyReactNativeSdk.trackEvent(
      eventName,
      JSON.stringify(eventParams),
      segmentationEventParamKeys
    );
  } else {
    return NotiflyReactNativeSdk.trackEvent(
      eventName,
      eventParams,
      segmentationEventParamKeys
    );
  }
}

export function setLogLevel(logLevel: number): Promise<void> {
  // only implemented on Android
  if (Platform.OS === 'android') {
    return NotiflyReactNativeSdk.setLogLevel(logLevel);
  } else {
    console.error(
      '[Notifly React Native SDK] setLogLevel is only supported on Android.'
    );
  }
  return Promise.resolve();
}

export function disableInAppMessage(): Promise<void> {
  return NotiflyReactNativeSdk.disableInAppMessage();
}

export function addNotificationClickListener(
  listener: NotificationClickListener
): Promise<void> {
  if (eventReceiver) {
    // only implemented on Android
    eventReceiver.addEventListener<OSNotificationClickEvent>(
      EventNames.NOTIFICATION_CLICKED,
      listener
    );

    if (!isNativeNotificationClickListenerRegistered) {
      NotiflyReactNativeSdk.addNotificationClickListener();
      isNativeNotificationClickListenerRegistered = true;
    }
  } else {
    console.error(
      '[Notifly React Native SDK] addNotificationClickListener is only supported on Android.'
    );
  }

  return Promise.resolve();
}

export function addInAppMessageEventListener(
  listener: InAppMessageEventListener
): InAppMessageSubscription {
  if (!NotiflyReactNativeSdkModule) {
    throw new Error(LINKING_ERROR);
  }
  return new NativeEventEmitter(NotiflyReactNativeSdkModule).addListener(
    EventNames.IN_APP_MESSAGE_EVENT,
    listener
  );
}

const notifly = {
  initialize,
  setUserId,
  setUserProperties,
  setEmail,
  setPhoneNumber,
  setTimezone,
  setEventLoggingEnabled,
  trackEvent,
  getNotiflyUserId,
  setLogLevel,
  disableInAppMessage,
  addNotificationClickListener,
  addInAppMessageEventListener,
};

export default notifly;
