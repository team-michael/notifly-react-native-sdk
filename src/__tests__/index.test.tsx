import { NativeModules } from 'react-native';
import notifly, { setEventLoggingEnabled } from '../index';

jest.mock('react-native', () => ({
  NativeModules: {
    NotiflyReactNativeSdk: {
      initialize: jest.fn().mockResolvedValue(undefined),
      setEventLoggingEnabled: jest.fn().mockResolvedValue(undefined),
      trackEvent: jest.fn().mockResolvedValue(undefined),
    },
  },
  Platform: {
    OS: 'ios',
    select: (options: { ios: string }) => options.ios,
  },
}));

beforeEach(() => jest.clearAllMocks());

it.each([
  { description: 'omitted', options: {} },
  { description: 'provided', options: { password: 'legacy-password' } },
])('uses the username at the native bridge with password $description', async ({
  options,
}) => {
  await expect(
    notifly.initialize({
      projectId: 'project-id',
      username: 'project-username',
      ...options,
    })
  ).resolves.toBeUndefined();

  const nativeInitialize = NativeModules.NotiflyReactNativeSdk.initialize;
  expect(nativeInitialize).toHaveBeenCalledTimes(1);
  expect(nativeInitialize).toHaveBeenCalledWith(
    'project-id',
    'project-username',
    'project-username'
  );
});

it('forwards both logging settings and keeps tracking events while disabled', async () => {
  const native = NativeModules.NotiflyReactNativeSdk;

  await expect(notifly.setEventLoggingEnabled(false)).resolves.toBeUndefined();
  expect(native.setEventLoggingEnabled).toHaveBeenCalledWith(false);

  await notifly.trackEvent('product_view', { id: 'abc' }, ['id']);
  expect(native.trackEvent).toHaveBeenCalledWith('product_view', '{"id":"abc"}', [
    'id',
  ]);

  await expect(setEventLoggingEnabled(true)).resolves.toBeUndefined();
  expect(native.setEventLoggingEnabled).toHaveBeenLastCalledWith(true);
  expect(native.setEventLoggingEnabled).toHaveBeenCalledTimes(2);
  expect(native.trackEvent).toHaveBeenCalledTimes(1);
});

it('propagates native errors when changing the logging setting', async () => {
  const error = new Error('Native module error');
  NativeModules.NotiflyReactNativeSdk.setEventLoggingEnabled.mockRejectedValueOnce(
    error
  );

  await expect(setEventLoggingEnabled(false)).rejects.toBe(error);
});
