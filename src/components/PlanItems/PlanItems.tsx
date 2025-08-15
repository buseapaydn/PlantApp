import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Plan, PlanKey } from '../../types/features.ts';
import { styles } from './PlanItems.style.tsx';

const Plans: Plan[] = [
  { key: 'monthly', title: '1 Month', subtitle: '$2.99/month, auto renewable' },
  { key: 'yearly',  title: '1 Year',  subtitle: 'First 3 days free, then $529.99/year', badge: 'Save 50%' },
];

type Props = {
  value: PlanKey;
  onChange: (k: PlanKey) => void;
};

const PlanItems: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      {Plans.map((plan) => {
        const selected = plan.key === value;
        return (
          <Pressable
            key={plan.key}
            onPress={() => onChange(plan.key)}
            style={({ pressed }) => [
              styles.card,
              selected && styles.cardSelected,
              pressed && { opacity: 0.9 },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
              {selected ? <View style={styles.radioInner} /> : null}
            </View>

            <View style={styles.textCol}>
              <Text style={[styles.title, selected && styles.titleSelected]}>{plan.title}</Text>
              <Text style={[styles.subtitle ]} numberOfLines={1}>
                {plan.subtitle}
              </Text>
            </View>

            {plan.badge && selected ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{plan.badge}</Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
};

export default PlanItems;
