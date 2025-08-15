import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors.ts';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container:{
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:COLORS.payWellGreen,
    flex:1
  },
  imageBackground: {
    top:scale(0),
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
  },
  content:{
    width: scale(327),
    height:scale(514),
    top:scale(100),
    gap:scale(8),
  },
  titleContainer:{
    width: scale(327),
    height:scale(71),
    gap:scale(8),
  },
  titleText:{
    gap:scale(4),
    color:COLORS.white,
    fontSize:scale(30),
    width:scale(700),
    fontFamily:Rubik.regular
  },
  titleDetailText:{
    color:COLORS.textBlur,
    fontSize:scale(17),
    fontFamily:Rubik.regular
  },
  featuresContainer:{
    flexDirection:'row',
    gap:scale(8),
    height:scale(130),
  },
  legalContainer:{
    gap:scale(8),
    justifyContent:'center',
    alignItems:'center',
    width:scale(327),
  },
  legalText:{
    fontSize:scale(8),
    color:COLORS.textBlurLight,
    fontFamily:Rubik.regular
  },
  termsText:{
    fontSize:scale(11),
    color:COLORS.textBlurLight,
    fontFamily:Rubik.regular
  },
  closeView:{
    right:scale(24),
    top:scale(55),
    position:'absolute',
  }
});
