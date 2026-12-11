import { NativeModules } from 'react-native';
import notifly from '../index';

jest.mock('react-native', () => ({
  NativeModules: {
    NotiflyReactNativeSdk: {
      initialize: jest.fn().mockResolvedValue(undefined),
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
