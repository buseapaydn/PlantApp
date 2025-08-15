import { StyleSheet } from 'react-native';
import { scale, scaledFont } from '../../../theme/responsive.ts';
import { COLORS} from '../../../theme/colors.ts';
import { Rubik } from '../../../theme/fonts.ts';

export const styles = StyleSheet.create({
  buttonView:{
    width: scale(327),
    height: scale(56),
    justifyContent:'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: scale(12),
  },
  buttonText:{
    fontFamily:Rubik.regular,
    fontSize: scaledFont(15),
    fontWeight:'700',
    color: COLORS.white
  },
});
