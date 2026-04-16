export type returnComponent = string | Component<any> | Promise<string|Component<any>>;
export type Component<T> = (props?: T) => returnComponent;

