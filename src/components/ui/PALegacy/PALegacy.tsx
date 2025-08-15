import React from 'react';
import { Text, TouchableOpacity, ViewStyle, View } from 'react-native';
import { styles } from './PALegacy.style.tsx';

type Props = {
  onPressTermsOfUse: () => void;
  onPressPrivacyPolicy: () => void;
  style?: ViewStyle | ViewStyle[];
};

const PALegacy: React.FC<Props> = ({onPressTermsOfUse, onPressPrivacyPolicy, style }) => {
  return (
    <View style={[styles.legalTextView, style]}>
      <Text style={styles.legalText}>By tapping next, you are agreeing to PlantID.</Text>
      <View style={styles.legalTextUnderLineView}>
        <TouchableOpacity onPress={onPressTermsOfUse}>
          <Text style={styles.legalTextUnderLine}>Terms of Use</Text>
        </TouchableOpacity>
        <Text style={styles.legalText}> & </Text>
        <TouchableOpacity onPress={onPressPrivacyPolicy}>
          <Text style={styles.legalTextUnderLine}>Privacy Policy.</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PALegacy;
