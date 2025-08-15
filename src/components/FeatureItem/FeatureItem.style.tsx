import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors.ts';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  featuresContainer:{
    flexDirection:'row',
    gap:scale(8),
    height:scale(130),
  },
  featuresView:{
    width:scale(156),
    height:scale(130),
    backgroundColor:COLORS.blur,
    borderRadius:scale(14),
  },
  featureIcon:{
    width:scale(36),
    height:scale(35.68),
    top:scale(16.32),
    left:scale(16),
  },
  featureTextContainer:{
    width:scale(97),
    height:scale(46),
    left:scale(16),
    top:scale(28),
    gap:(8),
  },
  featureTitleText:{
    color:COLORS.white,
    fontSize:scale(20),
    fontWeight:'500',
    fontFamily:Rubik.regular
  },
  featureDetailText:{
    fontSize:scale(13),
    fontWeight:'400',
    color:COLORS.textBlur,
    fontFamily:Rubik.regular
  },
});
