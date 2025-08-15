import { StyleSheet } from 'react-native';
import { scale } from '../../theme/responsive.ts';
import { COLORS } from '../../theme/colors.ts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pager: {
    width: '100%',
    height: scale(655),
  },
  slideOne:{
    alignItems: 'center',
  },
  slideTwo:{
    alignItems: 'center',
  },
  buttonView:{
    left: scale(24),
  },
  dotContainer:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    width: scale(375),
    gap:scale(8),
    top:scale(35)
  },
  dotView:{
    width:scale(6),
    height:scale(6),
    borderRadius:15,
    backgroundColor:COLORS.dotGreen
  },
  dotViewFilled:{
    width:scale(10),
    height:scale(10),
    borderRadius:15,
    backgroundColor:COLORS.dotGreenFilled
  },
  imageOverlay: {
    bottom:scale(0),
    resizeMode: 'cover',
    position: 'absolute',
    zIndex:0,
    width:scale(375)
  },
});
