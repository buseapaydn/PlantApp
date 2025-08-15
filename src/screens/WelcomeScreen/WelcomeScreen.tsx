import React, { useCallback } from 'react';
import { View, Image, Text, ImageBackground, Alert } from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import { OnboardingParamList } from '../../navigation/OnboardingStack.tsx';
import { styles } from './WelcomeScreen.style.tsx';
import PAButton from '../../components/ui/PAButton/PAButton.tsx';
import PALegacy from '../../components/ui/PALegacy/PALegacy.tsx';

type Nav = StackNavigationProp<OnboardingParamList, 'Welcome'>;

export default function WelcomeScreen({navigation}: {navigation: Nav}) {
  const backgroundImagePath = require("../../../assets/welcomeBackground.png")
  const welcomeImagePath = require("../../../assets/welcomeImage.png")

  const onPressLegacy = useCallback(() => {
    Alert.alert(
      'Welcome',
      'By tapping next, you are agreeing to PlantID.',
      [
        { text: 'Kapat', style: 'cancel' },
      ]
    );
  }, []);

  return (
    <ImageBackground style={[ styles.container]} source={backgroundImagePath} resizeMode="cover" >
      <View style={styles.headerTitle}>
        <View style={styles.titleView}>
          <Text style={styles.titleText}>Welcome to </Text>
          <Text style={[styles.titleText, {fontWeight: '500'}]}>PlantApp</Text>
        </View>
        <Text style={styles.titleDetail}>
          Identify more than 3000+ plants and{'\n'}
          88% accuracy.
        </Text>
      </View>

      <View style={styles.imageView}>
        <Image
          source={welcomeImagePath}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <PAButton buttonStyle={styles.buttonView} label={"Get Started"} onPress={() => navigation.navigate('Onboard')}></PAButton>
      <PALegacy style={styles.legalView} onPressTermsOfUse={onPressLegacy} onPressPrivacyPolicy={onPressLegacy}></PALegacy>

    </ImageBackground>
  );
}

