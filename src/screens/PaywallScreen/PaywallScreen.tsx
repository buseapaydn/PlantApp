import { useAppDispatch } from '../../redux/hooks.ts';
import { complete } from '../../redux/slices/onboarding/onboardingSlice.ts';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './PaywallScreen.style.tsx';
import FasterIcon from '../../../assets/icons/FasterIcon.svg';
import CloseIcon from '../../../assets/icons/CloseIcon.svg';
import UnlimitedIcon from '../../../assets/icons/UnlimitedIcon.svg';
import PAButton from '../../components/ui/PAButton/PAButton.tsx';
import { Feature } from '../../types/features.ts';
import FeatureItem from '../../components/FeatureItem/FeatureItem.tsx';
import PlanItems from '../../components/PlanItems/PlanItems.tsx';
import { scale } from '../../theme/responsive.ts';
import { StackNavigationProp } from '@react-navigation/stack';
import { TabParamList } from '../../navigation/TabNavigation.tsx';
import { Rubik } from '../../theme/fonts.ts';

type Nav = StackNavigationProp<TabParamList>;

export default function PaywallScreen({navigation}: {navigation: Nav}) {
  const dispatch = useAppDispatch();
  const payWellBackground = require('../../../assets/PaywellBackground.jpg');
  const [plan, setPlan] = React.useState<'monthly' | 'yearly'>('yearly');

  const onPress = () => {
    dispatch(complete());
  };

  const Features: Feature[] = [
    { key: 'unlimited', title: 'Unlimited', detail: 'Plant Identify', Icon: UnlimitedIcon },
    { key: 'faster',    title: 'Faster',    detail: 'Process',       Icon: FasterIcon },
    { key: 'detailed',  title: 'Detailed',  detail: 'Plant Care',    Icon: FasterIcon },
  ];

  return (
    <View style={styles.container}>
      <Image
        source={payWellBackground}
        style={[ styles.imageBackground]}>
      </Image>

      <TouchableOpacity onPress={onPress} style={styles.closeView}>
        <CloseIcon width={24} height={24} ></CloseIcon>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>
            <Text style={{ fontWeight: '700', fontFamily: Rubik.regular }}>PlantApp</Text> Premium
          </Text>
          <Text style={styles.titleDetailText}>Access All Features</Text>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.featuresContainer}
          showsHorizontalScrollIndicator={false}
        >
          {Features.map(({ key, ...item }) => (
            <FeatureItem key={key} {...item} />
          ))}
        </ScrollView>

        <View style={{ gap:scale(30)}}>
          <PlanItems value={plan} onChange={setPlan} />
          <PAButton onPress={onPress} label={"Try free for 3 days"}/>
        </View>

        <View style={styles.legalContainer}>
          <Text style={styles.legalText}>After the 3-day free trial period you’ll be charged ₺274.99 per year unless you{'\n'} cancel before the trial expires. Yearly Subscription is Auto-Renewable</Text>
          <Text style={styles.termsText}>Terms  •  Privacy  •  Restore</Text>
        </View>

      </View>
    </View>

  );
}

