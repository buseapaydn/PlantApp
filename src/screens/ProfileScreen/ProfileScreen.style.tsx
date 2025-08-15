import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors.ts';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container:{
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:COLORS.homeColor,
    top:scale(59),
    gap:scale(10)
  },
  avatar: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(60),
    backgroundColor: COLORS.lightGreen,
  },
  label:{
    color:COLORS.payWellGreen,
    fontSize:scale(18),
    fontWeight:'bold',
    fontFamily:Rubik.regular
  },
  title:{
    color:COLORS.payWellGreen,
    marginTop:scale(18),
    fontSize:scale(20),
    fontWeight:'bold',
    fontFamily:Rubik.regular,
    marginBottom:scale(20),
  },
  image:{
    marginTop:scale(20),
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    marginBottom: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGreen,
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
  },
  categoryTitle: {
    padding: scale(16),
    color: COLORS.black,
    fontSize: scale(16),
    lineHeight: scale(22),
    fontWeight: '500',
    fontFamily:Rubik.regular
  },
  buttonView:{
    marginBottom:scale(20),
  }
});
