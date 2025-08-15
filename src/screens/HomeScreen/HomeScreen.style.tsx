import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors.ts';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container:{
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:COLORS.homeColor,
    top:scale(0),
    gap:scale(20)
  },
  premiumContainer:{
    width: scale(327),
    height: scale(64),
    backgroundColor:COLORS.premium,
    borderRadius: scale(15),
    justifyContent: 'flex-start',
    padding: scale(15),
    flexDirection: 'row',
    alignItems: 'center',
    gap:scale(23)
  },
  premiumIcon:{
    width:scale(36),
    height:scale(36),
  },
  premiumText:{
    color:COLORS.premiumTextGradient,
    fontSize:scale(16),
    fontWeight:'bold',
    fontFamily:Rubik.regular
  },
  premiumDetailText:{
    color:COLORS.premiumTextGradient,
    fontSize:scale(13),
    fontFamily:Rubik.regular
  },
  getStartedContainer:{
    left:scale(24),
    height:scale(210),
    gap:scale(20),
  },
  getStartedText:{
    color:'#13231B',
    fontSize:scale(15),
    fontWeight:'500',
    fontFamily:Rubik.regular
  },
  questionCardContainer:{
    width: scale(240),
    height:scale(164),
    borderRadius:scale(16),
    overflow: 'hidden',
    backgroundColor: COLORS.dotGreenFilled,
    justifyContent: 'flex-end',
  },
  cardImage: {
    borderRadius:scale(16),
  },
  bottomTextWrap: {
    paddingHorizontal: scale(14),
    paddingVertical: scale(12),
  },
  questionTitle: {
    color: COLORS.white,
    fontSize: scale(16),
    lineHeight: scale(22),
    fontWeight: '500',
    fontFamily:Rubik.regular
  },
  categoryContainer:{
    width: scale(330),
    height: scale(250),
  },
  categoryItemContainer:{
    borderRadius:scale(16),
    width: scale(158),
    height: scale(152),
    borderColor:COLORS.black,
  },
  categoryImage: {
    borderWidth:1,
    borderColor: COLORS.line,
    position: 'absolute',
    width: scale(158),
    height:scale(152),
    borderRadius:scale(16),
    backgroundColor: COLORS.white,
    justifyContent: 'flex-end',
  },
  categoryTitle: {
    padding: scale(16),
    color: COLORS.black,
    fontSize: scale(16),
    lineHeight: scale(22),
    fontWeight: '500',
    fontFamily:Rubik.regular
  },
});
