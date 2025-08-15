import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors.ts';
import { scale } from '../../../theme/responsive.ts';
import { Rubik } from '../../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
  },
  bg: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  titleWrap: {
    width: scale(327),
    marginBottom: scale(12),
  },
  title: {
    fontSize: scale(16),
    color: COLORS.black,
    fontFamily:Rubik.regular
  },
  subtitle: {
    marginTop: scale(4),
    fontSize: scale(24),
    fontWeight: '700',
    color: COLORS.black,
    fontFamily:Rubik.regular
  },
  searchWrap: {
    paddingBottom: scale(12),
    width: scale(327),
  },
  searchInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textBlur,
    borderRadius: scale(14),
    paddingHorizontal: scale(12),
    height: scale(42),
    borderWidth:1,
    borderColor: COLORS.catskillWhite
  },
  searchIcon: {
    marginRight: scale(8),
  },
  input: {
    fontSize: scale(14),
    color: COLORS.black,
    paddingVertical: 0,
    fontFamily:Rubik.regular
  },
  clear: {
    fontSize: scale(20),
    color: COLORS.black,
    marginLeft: scale(8),
    lineHeight: scale(20),
    fontFamily:Rubik.regular
  },
  clearPlaceholder: {
    width: scale(20),
  },
});
