import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  colors,
  fontSize,
  fontWeight,
  radius,
  shadow,
  spacing,
} from '../styles/appStyles';
import {MealSummary} from '../types';

interface MealCardProps {
  meal: MealSummary;
  onPress: () => void;
}

export function MealCard({
  meal,
  onPress,
}: MealCardProps): React.JSX.Element {
  const [imageError, setImageError] = useState(false);

  const showImage = meal.imageUrl.trim().length > 0 && !imageError;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}>
      <View style={styles.imageWrapper}>
        {showImage ? (
          <Image
            source={{uri: meal.imageUrl}}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackIcon}>🥘</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {meal.name}
        </Text>

        <Text style={styles.area} numberOfLines={1}>
          {meal.area}
        </Text>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText} numberOfLines={1}>
            {meal.category}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  imageWrapper: {
    width: 98,
    height: 98,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.primaryLight,
    marginRight: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackIcon: {
    fontSize: 42,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  area: {
    color: colors.textMuted,
    fontSize: fontSize.sm,
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.round,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    color: colors.primaryDark,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    textTransform: 'uppercase',
  },
});