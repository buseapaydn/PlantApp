import React, { useRef, useState } from 'react';
import { View, Image, ImageBackground } from 'react-native';
import PagerView from 'react-native-pager-view';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingParamList } from '../../navigation/OnboardingStack';
import { styles } from './OnboardingScreen.style';
import PAButton from '../../components/ui/PAButton/PAButton';
import OnboardSlideOne from '../../components/OnboardSlideOne/OnboardSlideOne';
import OnboardSlideTwo from '../../components/OnboardSlideTwo/OnboardSlideTwo';

type Nav = StackNavigationProp<OnboardingParamList, 'Onboard'>;

export default function OnboardingScreen({ navigation }: { navigation: Nav }) {
  const pagerRef = useRef<PagerView>(null);

  const [step, setStep] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  const onboardOneBackground = require('../../../assets/onboardOneBackground.png');
  const overlayImagePath = require('../../../assets/onboardTwoOverlay.png');

  const goNext = () => {
    const nextStep = step + 1;

    if (nextStep >= 2) {
      setStep(nextStep);
      navigation.navigate('Paywall');
      return;
    }

    setStep(nextStep);
    pagerRef.current?.setPage(1);
  };

  const onSelected = (page: any) => {
    setCurrentPage(page.nativeEvent.position);
  };

  return (
    <ImageBackground source={onboardOneBackground} style={styles.container}>
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={onSelected}
        overdrag={false}
        scrollEnabled={false}
      >
        <View key="1">
          <OnboardSlideOne style={styles.slideOne} />
        </View>
        <View key="2">
          <OnboardSlideTwo style={styles.slideTwo} />
        </View>
      </PagerView>

      <Image
        source={overlayImagePath}
        style={styles.imageOverlay}
      />

      <PAButton
        buttonStyle={styles.buttonView}
        label="Continue"
        onPress={goNext}
      />

      <View style={styles.dotContainer}>
        {Array.from({ length: 3 }).map((_, i) => (
          <View
            key={i}
            style={i === step ? styles.dotViewFilled : styles.dotView}
          />
        ))}
      </View>
    </ImageBackground>
  );
}
