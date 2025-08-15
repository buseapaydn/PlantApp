import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  ImageBackground,
  View,
  TextInput,
  ImageSourcePropType,
} from 'react-native';
import { styles } from './PAHeader.style.tsx';
import { COLORS } from '../../../theme/colors.ts';
import SearchIcon from '../../../../assets/icons/SearchIcon.svg';
import { scale } from '../../../theme/responsive.ts';

type Props = {
  backgroundSource: ImageSourcePropType;
  title?: string;
  subtitle?: string;
  placeholder?: string;
  searchValue?: string;
  defaultSearchValue?: string;
  onChangeSearch?: (text: string) => void;
  onSubmitSearch?: (text: string) => void;
  height?: number;
};

const PAHeader: React.FC<Props> = ({
                                     backgroundSource,
                                     title,
                                     subtitle,
                                     placeholder ,
                                     searchValue,
                                     defaultSearchValue = '',
                                     onChangeSearch,
                                     onSubmitSearch,
                                     height = scale(180),
                                   }) => {
  const [internalValue, setInternalValue] = useState(defaultSearchValue);

  const value = searchValue !== undefined ? searchValue : internalValue;

  const handleChange = (text: string) => {
    if (searchValue === undefined) setInternalValue(text);
    onChangeSearch?.(text);
  };

  const handleSubmit = () => {
    onSubmitSearch?.(value);
  };

  const handleClear = () => {
    handleChange('');
  };

  return (
    <View style={[styles.container, { height: height }]}>
      <ImageBackground
        source={backgroundSource}
        style={styles.bg}
      >

        <View style={styles.titleWrap}>
          {!!title && <Text style={styles.title}>{title}</Text>}
          {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>

        <View style={styles.searchWrap}>
          <View style={styles.searchInner}>
            <View style={styles.searchIcon}>
              <SearchIcon width={20} height={20} ></SearchIcon>
            </View>

            <TextInput
              style={styles.input}
              value={value}
              onChangeText={handleChange}
              onSubmitEditing={handleSubmit}
              placeholder={placeholder}
              placeholderTextColor={COLORS.scorpion}
              returnKeyType="search"
            />

            {value?.length ? (
              <TouchableOpacity onPress={handleClear} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Text style={styles.clear}>×</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.clearPlaceholder} />
            )}
          </View>
        </View>
      </ImageBackground>
    </View>
  );

};

export default PAHeader;
