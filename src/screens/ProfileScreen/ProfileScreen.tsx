import React, { useMemo } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { TabParamList } from '../../navigation/TabNavigation.tsx';
import PAButton from '../../components/ui/PAButton/PAButton.tsx';
import { styles } from './ProfileScreen.style.tsx';
import { useGetCategoriesQuery } from '../../services/api.ts';
import { scale } from '../../theme/responsive.ts';
import { Category } from '../../types/category.ts';

type Nav = StackNavigationProp<TabParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: { navigation: Nav }) {
  const profile = require('../../../assets/PaywellBackground.jpg');
  const { data:categories } = useGetCategoriesQuery();

  const myPlants: Category[] = useMemo(
    () => (categories ?? []).slice(0, 4),
    [categories]
  );

  const PlantCard: React.FC<{ item: Category;  }> = ({ item }) => {
    return (
      <TouchableOpacity style={styles.categoryItemContainer}>
        <Image
          source={{ uri: item.image.url }}
          style={styles.categoryImage}
          resizeMode="cover"
          accessible={false}
        />
        <Text style={styles.categoryTitle} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.image}>
        <Image
          source={profile}
          style={styles.avatar}
        />
      </TouchableOpacity>

      <Text style={styles.label}>Buse Apaydın</Text>
      <Text style={styles.title}>My Plants</Text>

      <FlatList
        data={myPlants}
        numColumns={2}
        keyExtractor={(it) => String(it.id)}
        columnWrapperStyle={{ gap: scale(14) }}
        contentContainerStyle={{ gap: scale(14)}}
        renderItem={({ item }) => (
          <PlantCard item={item} />
        )}
        showsVerticalScrollIndicator={false}
      />

      <PAButton buttonStyle={styles.buttonView} label={'Logout'}></PAButton>
    </View>
  );
}

