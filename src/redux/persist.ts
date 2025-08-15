import AsyncStorage from '@react-native-async-storage/async-storage';
import {PersistConfig} from 'redux-persist';

const persistConfig: PersistConfig<any> = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['onboarding'],
};

export default persistConfig;
