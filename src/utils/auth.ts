import AsyncStorage from '@react-native-async-storage/async-storage';

export type StoredUser = {
  id: number;
  name: string;
  email: string;
};

const USER_KEY = 'user';

export const saveUser = async (user: StoredUser) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = async (): Promise<StoredUser | null> => {
  const raw = await AsyncStorage.getItem(USER_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
};

export const removeUser = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};

export const isLoggedIn = async () => {
  const user = await getUser();
  return !!user;
};
