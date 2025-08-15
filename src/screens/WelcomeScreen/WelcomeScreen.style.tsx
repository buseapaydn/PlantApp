import { StyleSheet } from 'react-native';
import { scale, scaledFont } from '../../theme/responsive.ts';
import { COLORS} from '../../theme/colors.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container: {
    flex:1,
  },
  headerTitle:{
    width: scale(300),
    height: scale(85),
    gap:scale(8),
    left:scale(24),
    top:scale(79),
  },
  imageView:{
    left:scale(12),
    width: scale(375),
    height: scale(499),
    top: scale(100),
  },
  image: {
    resizeMode: 'cover',
    borderRadius:2,
  },
  titleView:{
    flexDirection:'row',
    width: scale(286),
    height: scale(33),
    lineHeight: scale(300)
  },
  titleText:{
    fontFamily: Rubik.regular,
    fontSize: scaledFont(28),
  },
  titleDetail:{
    width: scale(300),
    height: scale(44),
    fontSize: scaledFont(16),
    lineHeight: scale(22),
    fontWeight:'400',
    color: COLORS.smoked,
    fontFamily: Rubik.regular,
  },
  buttonView:{
    left: scale(24),
    top: scale(70),
  },
  legalView:{
    top: scale(90),
  }
});
