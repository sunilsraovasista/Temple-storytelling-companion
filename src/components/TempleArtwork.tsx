import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme";

export function TempleArtwork({
  image,
  style,
  iconSize = 30,
  showLabel = false,
}: {
  image?: string | null;
  style?: any;
  iconSize?: number;
  showLabel?: boolean;
}) {
  if (image) return <Image source={{ uri: image }} style={style} resizeMode="cover" />;

  return (
    <View style={[styles.fallback, style]}>
      <View style={styles.motif}>
        <Ionicons name="business-outline" size={iconSize} color={COLORS.saffron} />
      </View>
      {showLabel ? <Text style={styles.label}>Story preview</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: COLORS.saffronLight,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  motif: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.58)",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    marginTop: 8,
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 0.8,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
