import React, { useMemo } from 'react';
import { FlatList, Image, ImageBackground, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './HomeScreen.style.tsx';
import PAHeader from '../../components/ui/PAHeader/PAHeader.tsx';
import MessageIcon from '../../../assets/icons/MessageIcon.svg'
import ArrowIcon from '../../../assets/icons/ArrowIcon.svg'
import { useGetArticlesQuery, useGetCategoriesQuery } from '../../services/api.ts';
import { HomeCard } from '../../types/homeCards.ts';
import { Category } from '../../types/category.ts';
import { scale } from '../../theme/responsive.ts';
import { StackNavigationProp } from '@react-navigation/stack';
import { TabParamList } from '../../navigation/TabNavigation.tsx';

type Nav = StackNavigationProp<TabParamList, 'Home'>;

export default function HomeScreen({navigation}: {navigation: Nav}) {
  const headerBackground = require('../../../assets/headerBackground.jpg');
  const { data } = useGetArticlesQuery();
  const { data:categories } = useGetCategoriesQuery();

  const QuestionCard: React.FC<{ item: HomeCard }> = ({ item }) => {
    const imageUri = (item as any).imageUri ?? (item as any).image_uri;

    return (
      <TouchableOpacity >
        <ImageBackground
          source={{ uri: imageUri }}
          style={styles.questionCardContainer}
          imageStyle={styles.cardImage}
        >
          <View style={styles.bottomTextWrap}>
            <Text style={styles.questionTitle} numberOfLines={2}>
              {item.title}
            </Text>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  const CategoryCard: React.FC<{ item: Category;  }> = ({ item }) => {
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
      <PAHeader
        backgroundSource={headerBackground}
        title="Hi, plant lover!"
        subtitle="Good Afternoon! ⛅"
        placeholder="Search for plants"
        onChangeSearch={()=> {
            console.log();}}
        onSubmitSearch={()=> {
            console.log();}}
      ></PAHeader>

      <TouchableOpacity style={styles.premiumContainer}>
        <View style={styles.premiumIcon}>
          <MessageIcon ></MessageIcon>
        </View>
        <View>
          <Text style={styles.premiumText}>FREE Premium Available</Text>
          <Text style={styles.premiumDetailText}>Tap to upgrade your account!</Text>
        </View>
        <ArrowIcon ></ArrowIcon>
      </TouchableOpacity>

      <View style={styles.getStartedContainer}>
        <Text style={styles.getStartedText}>Get Started</Text>

        <FlatList
          horizontal
          data={data}
          keyExtractor={(item) => String(item.id)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: scale(12) }}
          renderItem={({ item }) => <QuestionCard item={item} />}
          decelerationRate="fast"
        />
      </View>

      <View style={styles.categoryContainer}>

        <FlatList
          data={categories}
          numColumns={2}
          keyExtractor={(it) => String(it.id)}
          columnWrapperStyle={{ gap: scale(14) }}
          contentContainerStyle={{ gap: scale(14)}}
          renderItem={({ item }) => (
            <CategoryCard item={item} />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>

    </View>
  );
}
