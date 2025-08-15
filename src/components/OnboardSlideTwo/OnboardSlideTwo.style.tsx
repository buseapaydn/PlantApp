import { StyleSheet } from 'react-native';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  titleContainer:{
    width:scale(315),
    height:scale(66),
    lineHeight: scale(24),
    top:scale(80)
  },
  titleView:{
    width : scale(303),
    height:scale(66),
    flexDirection:'column',
    gap:scale(8),
  },
  titleLineView:{
    flexDirection:'row',
  },
  titleText:{
    fontFamily:Rubik.regular,
    fontSize:scale(28),
    textShadowColor: '#00000040',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 4,
  },
  imageView:{
    top:scale(60),
    width: scale(375),
    height: scale(530),
    alignItems:'center',
  },
  image: {
    top:scale(22),
    resizeMode: 'cover',
    position: 'absolute',
  },
  imageIphone:{
    top:scale(82),
    resizeMode: 'cover',
  },
  brushView:{
    width:scale(152),
    height:scale(13),
    left:scale(130),
    top:scale(38),
    position:'absolute',
  },
});
