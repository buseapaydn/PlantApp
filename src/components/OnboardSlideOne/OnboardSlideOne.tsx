import React from 'react';
import { View, Text, Image, ViewStyle } from 'react-native';
import { styles } from './OnboardSlideOne.style.tsx';

type Props = {
  style?: ViewStyle | ViewStyle[];
};

const OnboardSlideOne: React.FC<Props> = ({style }) => {

  const onboardImagePath = require("../../../assets/onboardOne.png")
  const brushImagePath = require("../../../assets/brush.png")

  return (
    <View style={style}>
      <View style={styles.titleContainer}>
        <View style={styles.brushView}>
          <Image
            source={brushImagePath}
            resizeMode="cover"
          />
        </View>
        <View style={styles.titleView}>
          <View style={styles.titleLineOneView}>
            <Text style={[styles.titleText, { fontWeight:'500'}]}>Take a photo to </Text>
            <Text style={[styles.titleText, { fontWeight:'800'}]}>identify</Text>
          </View>
          <Text style={styles.titleText}>the plant!</Text>
        </View>
      </View>
      <View style={styles.imageView}>
        <Image
          source={onboardImagePath}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

export default OnboardSlideOne;
