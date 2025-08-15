import React from 'react';
import { Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { styles } from './PAButton.style.tsx';

type Props = {
  label?: string;
  onPress?: () => void;
  buttonStyle?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
};

const PAButton: React.FC<Props> = ({
                                     label = '',
                                     onPress = () => {},
                                     buttonStyle,
                                     textStyle,
                                   }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.buttonView, buttonStyle]}
      activeOpacity={0.8}
      accessibilityRole="button"
    >
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default PAButton;
