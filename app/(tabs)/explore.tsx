import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, Image, Pressable, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { useLocale } from "../../src/i18n";

type Region = "north" | "south";
const regionForTemple = (id: string): Region | null => {
  if (id === "kashi") return "north";
  if (id === "mantralaya" || id === "hampi") return "south";
  return null;
};

export default function ExploreScreen() {
  const { t } = useLocale();
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<Region | null>(null);
  const filteredTemples = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return temples.filter((temple) => {
      const matchesRegion = !region || regionForTemple(temple.id) === region;
      const matchesSearch = !query || [temple.name, temple.place, temple.tagline, temple.category]
        .some((value) => value.toLocaleLowerCase().includes(query));
      return matchesRegion && matchesSearch;
    });
  }, [search, region]);

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <Text style={s.kicker}>{t("begin").toUpperCase()}</Text>
      <Text style={s.title}>{t("exploreTab")}</Text>
      <Text style={s.sub}>{t("intro")}</Text>
      <View style={s.search}>
        <Ionicons name="search" size={18} color={COLORS.muted}/>
        <TextInput
          accessibilityLabel={t("search")}
          value={search}
          onChangeText={setSearch}
          placeholder={t("search")}
          placeholderTextColor={COLORS.muted}
          returnKeyType="search"
          style={s.searchInput}
        />
        {search.length > 0 ? (
          <Pressable onPress={() => setSearch("")} accessibilityRole="button" accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={18} color={COLORS.muted}/>
          </Pressable>
        ) : null}
      </View>

      <View style={s.headingRow}>
        <Text style={s.heading}>{t("regions")}</Text>
        {region || search ? (
          <Pressable accessibilityRole="button" onPress={() => { setRegion(null); setSearch(""); }}>
            <Text style={s.reset}>{t("seeAll")}</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={s.regionGrid}>
        {([
          { key: "north" as const, label: t("northRegion"), icon: "🏔️" },
          { key: "south" as const, label: t("southRegion"), icon: "🪷" },
        ]).map((item) => (
          <Pressable
            key={item.key}
            accessibilityRole="button"
            accessibilityState={{ selected: region === item.key }}
            onPress={() => setRegion((current) => current === item.key ? null : item.key)}
            style={[s.region, region === item.key && s.regionSelected]}
          >
            <Text style={s.regionIcon}>{item.icon}</Text>
            <Text style={s.regionTitle}>{item.label}</Text>
            <Ionicons name={region === item.key ? "checkmark-circle" : "chevron-forward"} size={17} color={COLORS.saffron}/>
          </Pressable>
        ))}
      </View>

      <View style={s.headingRow}>
        <Text style={s.heading}>{t("stories")}</Text>
        <Text style={s.count}>{filteredTemples.length} / {temples.length}</Text>
      </View>
      {filteredTemples.map((temple) => (
        <Pressable
          key={temple.id}
          accessibilityRole="button"
          accessibilityLabel={`${temple.name}, ${temple.place}`}
          onPress={() => router.push(`/temple/${temple.id}`)}
          style={s.temple}
        >
          <Image source={{uri:temple.image}} style={s.image}/>
          <View style={s.templeCopy}>
            <Text style={s.place}>{temple.place}</Text>
            <Text style={s.name}>{temple.name}</Text>
            <Text style={s.desc}>{temple.tagline}</Text>
            <Text style={s.preview}>{temple.category} · Preview</Text>
          </View>
          <Ionicons name="chevron-forward" size={17} color={COLORS.muted}/>
        </Pressable>
      ))}
      {filteredTemples.length === 0 ? (
        <View style={s.empty}>
          <Ionicons name="search-outline" size={25} color={COLORS.muted}/>
          <Text style={s.emptyTitle}>No sample stories match</Text>
          <Text style={s.emptyText}>Try another temple, city or region. This preview currently contains only a small sample set.</Text>
          <Pressable accessibilityRole="button" onPress={() => { setRegion(null); setSearch(""); }} style={s.clearButton}>
            <Text style={s.clearText}>{t("seeAll")}</Text>
          </Pressable>
        </View>
      ) : null}
      <Text style={s.footer}>Sample story previews only · coverage is not a complete temple directory.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:20,paddingTop:26,paddingBottom:35},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:30,fontWeight:"700",color:COLORS.ink,marginTop:7},
  sub:{fontSize:14,lineHeight:21,color:COLORS.muted,marginTop:8,marginBottom:19},
  search:{minHeight:50,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,flexDirection:"row",alignItems:"center",paddingHorizontal:14,gap:10},
  searchInput:{flex:1,minWidth:0,fontSize:13,color:COLORS.ink,paddingVertical:10},
  headingRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:27,marginBottom:13},
  heading:{fontSize:18,fontWeight:"700",color:COLORS.ink},
  reset:{fontSize:12,fontWeight:"700",color:COLORS.saffron},
  count:{fontSize:11,color:COLORS.muted},
  regionGrid:{flexDirection:"row",gap:10},
  region:{flex:1,minHeight:54,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,padding:10,flexDirection:"row",alignItems:"center",gap:7},
  regionSelected:{backgroundColor:"#F3EDE2",borderColor:COLORS.saffron},
  regionIcon:{fontSize:17},
  regionTitle:{flex:1,fontSize:12,fontWeight:"700",color:COLORS.ink},
  temple:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:COLORS.card,borderRadius:16,padding:10,marginBottom:10,borderWidth:1,borderColor:COLORS.line},
  image:{width:92,height:92,borderRadius:11,backgroundColor:COLORS.saffronLight},
  templeCopy:{flex:1,minWidth:0},
  place:{fontSize:10,color:COLORS.muted,marginTop:4},
  name:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:4},
  desc:{fontSize:11,color:COLORS.muted,marginTop:4,lineHeight:16},
  preview:{fontSize:10,color:COLORS.saffron,marginTop:6,fontWeight:"600"},
  empty:{alignItems:"center",backgroundColor:COLORS.card,borderRadius:16,borderWidth:1,borderColor:COLORS.line,padding:20},
  emptyTitle:{fontSize:14,fontWeight:"700",color:COLORS.ink,marginTop:9},
  emptyText:{fontSize:12,lineHeight:18,color:COLORS.muted,textAlign:"center",marginTop:6},
  clearButton:{paddingHorizontal:18,paddingVertical:10,backgroundColor:COLORS.saffronLight,borderRadius:20,marginTop:12},
  clearText:{fontSize:12,color:COLORS.ink,fontWeight:"700"},
  footer:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:18}
});
