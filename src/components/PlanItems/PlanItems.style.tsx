import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors.ts';
import { scale } from '../../theme/responsive.ts';
import { Rubik } from '../../theme/fonts.ts';

export const styles = StyleSheet.create({
  container: {
    gap: scale(20),
    width: scale(327),
    height: scale(136),
  },
  card: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: scale(16),
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: scale(327),
    height: scale(60),
    paddingHorizontal: scale(12),
  },
  cardSelected: {
    backgroundColor: COLORS.payWellGreen,
    borderColor: COLORS.greenLight,
    shadowColor: COLORS.green,
    shadowOpacity:scale(0.25),
    shadowRadius: scale(12),
    shadowOffset: { width: scale(0), height: scale(6) },
  },
  radioOuter: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(15),
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: scale(12),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.blur,
  },
  radioOuterSelected: {
    borderColor: COLORS.greenLight,
    backgroundColor: COLORS.primary,
  },
  radioInner: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(10),
    backgroundColor: COLORS.white,
  },
  textCol: {
    flex: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: scale(16),
    fontWeight: '600',
    fontFamily:Rubik.regular
  },
  titleSelected: {
    color: COLORS.white,
    fontFamily:Rubik.regular
  },
  subtitle: {
    color: COLORS.textBlur,
    fontSize: scale(13),
    fontFamily:Rubik.regular
  },
  badge: {
    position: 'absolute',
    right: 0,
    top: scale(0),
    backgroundColor: COLORS.primary,
    width: scale(77),
    height: scale(26),
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: scale(15),
    borderBottomLeftRadius: scale(15),
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    fontFamily:Rubik.regular
  },
});
