import { StyleSheet } from 'react-native';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  titleContainer:{
    width:scale(315),
    height:scale(66),
    lineHeight: scale(24),
  },
  titleView:{
    top:scale(69),
    width : scale(303),
    height:scale(66),
    flexDirection:'column',
    gap:scale(8),
  },
  titleLineOneView:{
    flexDirection:'row',
  },
  titleText:{
    fontFamily:Rubik.medium,
    fontSize:scale(28),
  },
  imageView:{
    width: scale(375),
    height: scale(530),
    top: scale(80),
    alignItems:'center',
  },
  image: {
    resizeMode: 'cover',
  },
  brushView:{
    width:scale(136),
    height:scale(13),
    left:scale(190),
    top:scale(103),
    position:'absolute',
  },

});
