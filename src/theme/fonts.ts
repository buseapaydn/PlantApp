import { Platform } from 'react-native';

export const Rubik = {
  regular: Platform.select({ ios: 'Rubik-Regular', android: 'Rubik-Regular' })!,
  light:   Platform.select({ ios: 'Rubik-Light',   android: 'Rubik-Light' })!,
  medium:  Platform.select({ ios: 'Rubik-Medium',  android: 'Rubik-Medium'  })!,
  bold:    Platform.select({ ios: 'Rubik-Bold',    android: 'Rubik-Bold'    })!,
  italic:  Platform.select({ ios: 'Rubik-Italic',  android: 'Rubik-Italic'  })!,
} as const;

