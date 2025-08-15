import { Dimensions, PixelRatio, StyleSheet } from 'react-native';

let guidelineBaseWidth = 375;
let guidelineBaseHeight = 812;

const currentSize = () => Dimensions.get('window');


export const scale = (size: number, customWidth?: number) => {
  const { width } = currentSize();
  const w = customWidth ?? width;
  return (w / guidelineBaseWidth) * size;
};

export const scaledFont = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel(scale(size)));
