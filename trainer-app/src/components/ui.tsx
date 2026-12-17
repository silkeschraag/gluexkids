import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { ratingEntries, starString, type ExerciseRatings } from '../data/types';
import { colors, radius, spacing } from '../theme';

export function Chip({
  label,
  active,
  onPress,
  color = colors.text,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  color?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active && { backgroundColor: color, borderColor: color },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text style={[styles.chipText, active && { color: colors.white }]}>{label}</Text>
    </Pressable>
  );
}

export function Tag({ children, color = colors.surfaceAlt }: { children: ReactNode; color?: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: color }]}>
      <Text style={styles.tagText}>{children}</Text>
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  color = colors.orange,
  variant = 'solid',
}: {
  label: string;
  onPress: () => void;
  color?: string;
  variant?: 'solid' | 'outline';
}) {
  const solid = variant === 'solid';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        solid ? { backgroundColor: color } : { borderColor: color, borderWidth: 2 },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
      ]}
    >
      <Text style={[styles.buttonText, { color: solid ? colors.white : color }]}>{label}</Text>
    </Pressable>
  );
}

export function IntensityDots({ level }: { level: 1 | 2 | 3 }) {
  return (
    <View style={styles.dots} accessibilityLabel={`Intensität ${level} von 3`}>
      {[1, 2, 3].map((n) => (
        <View key={n} style={[styles.dot, n <= level && { backgroundColor: colors.orange }]} />
      ))}
    </View>
  );
}

/** Kompakte Sternzeile für Karten: 🏃★★☆ 🧠★★★ … */
export function RatingInline({ ratings }: { ratings: ExerciseRatings }) {
  return (
    <View style={styles.ratingInline}>
      {ratingEntries(ratings).map((r) => (
        <Text key={r.id} style={styles.ratingInlineText} accessibilityLabel={`${r.label} ${r.value} von 3`}>
          {r.emoji}
          <Text style={styles.ratingStars}>{starString(r.value)}</Text>
        </Text>
      ))}
    </View>
  );
}

/** Ausführliche Sternbewertung mit Beschriftung für die Detailseite. */
export function RatingTable({ ratings }: { ratings: ExerciseRatings }) {
  return (
    <View style={styles.ratingTable}>
      {ratingEntries(ratings).map((r) => (
        <View key={r.id} style={styles.ratingRow} accessibilityLabel={`${r.label} ${r.value} von 3`}>
          <Text style={styles.ratingLabel}>
            {r.emoji} {r.label}
          </Text>
          <Text style={[styles.ratingStars, styles.ratingStarsBig]}>{starString(r.value)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  ratingInline: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md, rowGap: 2 },
  ratingInlineText: { fontSize: 13, color: colors.text },
  ratingStars: { color: colors.yellow, fontWeight: '700', letterSpacing: 1 },
  ratingStarsBig: { fontSize: 20 },
  ratingTable: { gap: spacing.xs },
  ratingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 2 },
  ratingLabel: { fontSize: 15, fontWeight: '600', color: colors.text },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.text },
  tag: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.sm },
  tagText: { fontSize: 12, fontWeight: '700', color: colors.text },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  buttonText: { fontSize: 16, fontWeight: '800' },
  dots: { flexDirection: 'row', gap: 3 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.border },
});
