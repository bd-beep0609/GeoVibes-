import React, { useRef } from 'react';
import { Text, StyleSheet, Animated, Pressable, View, StyleProp, ViewStyle, Platform } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

interface BotonVolverProps {
  onPress: () => void;
  texto?: string;
  colorPrimario?: string;
  colorSecundario?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Botón "Volver" moderno tipo píldora translúcida con efecto glassmorphism,
 * microinteracción animada de pulsación/hover, icono de flecha estilizado
 * y contraste adaptado a la paleta de colores del país.
 */
export const BotonVolver: React.FC<BotonVolverProps> = ({
  onPress,
  texto = 'Volver',
  colorPrimario = '#0033A0',
  colorSecundario = '#001A52',
  style,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.93,
        useNativeDriver: true,
        speed: 25,
        bounciness: 4,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.85,
        duration: 90,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 25,
        bounciness: 4,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Limpiar flechas ASCII del texto si vienen en traducciones ("← Volver" -> "Volver")
  const textoLimpio = texto.replace(/^[←\s]+/, '');

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [
          styles.pillContainer,
          {
            backgroundColor: pressed
              ? 'rgba(0, 0, 0, 0.42)'
              : 'rgba(0, 0, 0, 0.28)',
            borderColor: 'rgba(255, 255, 255, 0.25)',
          },
          Platform.OS === 'web' && ({ cursor: 'pointer', userSelect: 'none' } as any),
        ]}
      >
        <View style={styles.iconCircle}>
          <FontAwesome5 name="arrow-left" size={13} color="#FFFFFF" />
        </View>
        <Text style={styles.pillText}>{textoLimpio}</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'flex-start',
  },
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
