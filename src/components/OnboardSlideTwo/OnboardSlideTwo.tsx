import React from 'react';
import { View, Text, Image, ViewStyle, ImageBackground } from 'react-native';
import { styles } from './OnboardSlideTwo.style.tsx';

type Props = {
  style?: ViewStyle | ViewStyle[];
};

const OnboardSlideTwo: React.FC<Props> = ({style }) => {

  const onboardImagePath = require("../../../assets/onboardFlatIPhone.png")
  const onboardArtWorkPath = require("../../../assets/onboardTwoArtwork.png")
  const onboardBackgroundTwo = require("../../../assets/onboardTwoBackground.png")
  const brushImagePath = require("../../../assets/brush.png")

  return (
    <View style={style}>
      <View style={styles.titleContainer}>
        <Image
          style={styles.brushView}
          source={brushImagePath}
        />

        <View style={styles.titleView}>
          <View style={styles.titleLineView}>
            <Text style={[styles.titleText, { fontWeight:'500'}]}>Get plant </Text>
            <Text style={[styles.titleText, { fontWeight:'800'}]}>care guides</Text>
          </View>
        </View>
      </View>

      <ImageBackground
        source={onboardBackgroundTwo}
        style={styles.imageView}>
        <Image
          source={onboardImagePath}
          style={styles.imageIphone}
          resizeMode="cover"
        />
        <Image
          source={onboardArtWorkPath}
          style={styles.image}
          resizeMode="cover"
        />
      </ImageBackground>
    </View>
  );
};

export default OnboardSlideTwo;
