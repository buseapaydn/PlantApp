import React from 'react';
import { SvgProps } from 'react-native-svg';

export type Feature = {
  key: string;
  title: string;
  detail: string;
  Icon: React.FC<SvgProps>;
};

export type PlanKey = 'monthly' | 'yearly';

export type Plan = {
  key: PlanKey;
  title: string;
  subtitle: string;
  badge?: string;
};
