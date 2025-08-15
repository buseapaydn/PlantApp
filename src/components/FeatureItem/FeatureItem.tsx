import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './FeatureItem.style.tsx';
import { Feature } from '../../types/features.ts';

const FeatureItem: React.FC<Omit<Feature, 'key'>> = ({ title, detail, Icon }) =>  {
  return (
    <View style={styles.featuresView}>
      <View style={styles.featureIcon}>
        <Icon width={36} height={36} />
      </View>
      <View style={styles.featureTextContainer}>
        <Text style={styles.featureTitleText}>{title}</Text>
        <Text style={styles.featureDetailText}>{detail}</Text>
      </View>
    </View>
  );
};

export default FeatureItem;
