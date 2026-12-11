export * from './notification';
export * from './inAppMessage';

export interface InitializeParams {
  projectId: string;
  username: string;
  /** @deprecated Omit this field. The SDK uses the username for compatibility. */
  password?: string;
}

export interface UserProperties {
  [key: string]: any;
}

export interface EventProperties {
  [key: string]: any;
}
