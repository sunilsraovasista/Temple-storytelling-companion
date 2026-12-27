import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, TextInput, Pressable, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../src/theme";
import { temples } from "../src/data/temples";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return temples;
    return temples.filter((temple) =>
      [temple.name, temple.place, temple.category, temple.tagline]
        .some((value) => value.toLocaleLowerCase().includes(term))
    );
  }, [query]);

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={s.back}>
          <Ionicons name="arrow-back" size={21} color={COLORS.ink} />
        </Pressable>
        <Text style={s.headerTitle}>Find a temple story</Text>
      </View>
      <View style={s.searchBox}>
        <Ionicons name="search" size={19} color={COLORS.muted} />
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Temple, city, region or story"
          placeholderTextColor={COLORS.muted}
          style={s.input}
          returnKeyType="search"
          accessibilityLabel="Search temples by name, place or story"
        />
        {query.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery("")}>
            <Ionicons name="close-circle" size={19} color={COLORS.muted} />
          </Pressable>
        ) : null}
      </View>
      <Text style={s.resultLabel}>{query.trim() ? `${results.length} matching stories` : "Available temple stories"}</Text>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.list}>
        {results.map((temple) => (
          <Pressable
            key={temple.id}
            accessibilityRole="button"
            onPress={() => router.push(`/temple/${temple.id}`)}
            style={s.result}
          >
            <Image source={{ uri: temple.image }} style={s.image} />
            <View style={s.resultCopy}>
              <Text style={s.place}>{temple.place}</Text>
              <Text style={s.name}>{temple.name}</Text>
              <Text style={s.description}>{temple.tagline}</Text>
              <Text style={s.category}>{temple.category} · {temple.duration}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
          </Pressable>
        ))}
        {results.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="search-outline" size={30} color={COLORS.saffron} />
            <Text style={s.emptyTitle}>No matching story yet</Text>
            <Text style={s.emptyCopy}>Try another temple name, city or keyword. The available catalogue is currently a small pilot sample.</Text>
          </View>
        ) : null}
      </ScrollView>
      <Text style={s.footer}>Search works without location access.</Text>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.paper, paddingTop: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, marginBottom: 18 },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line },
  headerTitle: { fontSize: 20, fontWeight: "700", color: COLORS.ink },
  searchBox: { minHeight: 52, marginHorizontal: 20, paddingHorizontal: 14, borderRadius: 15, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.card, flexDirection: "row", alignItems: "center", gap: 10 },
  input: { flex: 1, minHeight: 50, fontSize: 13, color: COLORS.ink },
  resultLabel: { marginHorizontal: 20, marginTop: 22, marginBottom: 11, fontSize: 12, fontWeight: "700", color: COLORS.muted },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  result: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10, marginBottom: 10, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.card },
  image: { width: 82, height: 82, borderRadius: 11, backgroundColor: COLORS.saffronLight },
  resultCopy: { flex: 1 },
  place: { fontSize: 10, color: COLORS.muted },
  name: { marginTop: 4, fontSize: 14, fontWeight: "700", color: COLORS.ink },
  description: { marginTop: 4, fontSize: 11, lineHeight: 15, color: COLORS.muted },
  category: { marginTop: 6, fontSize: 10, fontWeight: "600", color: COLORS.saffron },
  empty: { alignItems: "center", paddingHorizontal: 28, paddingVertical: 54 },
  emptyTitle: { marginTop: 13, fontSize: 16, fontWeight: "700", color: COLORS.ink },
  emptyCopy: { marginTop: 7, fontSize: 12, lineHeight: 18, color: COLORS.muted, textAlign: "center" },
  footer: { paddingHorizontal: 20, paddingVertical: 12, fontSize: 10, color: COLORS.muted, textAlign: "center" }
});
