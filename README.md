# Notifly React Native SDK

![npm](https://img.shields.io/npm/v/notifly-sdk)
![Downloads](https://img.shields.io/npm/dt/notifly-sdk)

_Notifly SDK for React Native_ is an easy-to-use package for integrating Notifly with your React Native applications. It supports both Android and iOS platforms.

## Installation

To install the package, run the following command:

```
npm install notifly-sdk@latest --save
```

or

```
yarn add notifly-sdk@latest
```

### iOS

Use iOS 15.0 or later. For `notifly-sdk` 4.6.2 or 4.6.3, add this line to your
app target in `ios/Podfile`. Replace any existing `notifly_sdk` declaration.
React Native autolinks the wrapper, and this declaration gives CocoaPods the
source for its native SDK dependency.

```ruby
pod 'notifly_sdk', :git => 'https://github.com/team-michael/notifly-ios-sdk.git', :tag => '2.10.1'
```

If your app uses a Notification Service Extension, add this line inside the extension target. Replace any existing `notifly_sdk_push_extension` declaration and keep its tag the same as the app SDK tag.

```ruby
pod 'notifly_sdk_push_extension', :git => 'https://github.com/team-michael/notifly-ios-sdk.git', :tag => '2.10.1'
```

Remove any direct `notifly_core` declaration from the Podfile. The app SDK installs the matching Core framework.

For a new integration, run the following from your project root.

```sh
cd ios
pod install
```

When upgrading an existing installation, run `pod update notifly_sdk --no-repo-update` from the `ios` directory to refresh the locked version. If your Podfile also declares the extension, run `pod update notifly_sdk notifly_sdk_push_extension --no-repo-update`.

## Usage

With `notifly-sdk` 4.6.3 or later, initialize with your project ID and username.

```ts
import notifly from 'notifly-sdk';

notifly.initialize({ projectId, username });
```

For 4.6.2 and earlier, pass the nonempty username as the `password` placeholder.

Please refer to our official documentation: 

* [English documentation](https://docs.notifly.tech/en/developer-guide/react-native-sdk)
* [Korean documentation](https://docs.notifly.tech/ko/developer-guide/react-native-sdk)

### In-app popup events

After initializing the SDK, subscribe on Android or iOS:

```tsx
useEffect(() => {
  const subscription = notifly.addInAppMessageEventListener((event) => {
    console.log(event.eventName, event.eventParams);
  });
  return () => subscription.remove();
}, []);
```

The API is also available as a named export. Events use the native SDK's names
and payloads unchanged; `eventParams` can be `null`. Each subscription is removed
independently. Register before triggering a popup; past events are not replayed.
