import { StyleSheet } from 'react-native';
import { scale, scaledFont } from '../../../theme/responsive.ts';
import { COLORS} from '../../../theme/colors.ts';
import { Rubik } from '../../../theme/fonts.ts';

export const styles = StyleSheet.create({
  legalTextView: {
    top:scale(20),
    flexDirection:'column',
    justifyContent:'center',
    alignItems:'center',
  },
  legalTextUnderLineView: {
    flexDirection:'row',
  },
  legalText:{
    fontSize: scaledFont(11),
    lineHeight: scale(15),
    fontWeight:'400',
    color: COLORS.lightGreen,
    fontFamily: Rubik.regular
  },
  legalTextUnderLine:{
    fontSize: scaledFont(11),
    lineHeight: scale(15),
    fontWeight:'400',
    color: COLORS.lightGreen,
    textDecorationLine: 'underline',
  }
});
