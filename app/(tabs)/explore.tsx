import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { TempleArtwork } from "../../src/components/TempleArtwork";

const regions = ["North India", "South India", "East India", "West India", "Central India"];

export default function ExploreScreen() {
  const params = useLocalSearchParams<{ region?: string }>();
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(params.region ?? null);

  useEffect(() => {
    if (params.region) setSelectedRegion(params.region);
  }, [params.region]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return temples.filter(temple => {
      const matchesRegion = !selectedRegion || temple.region === selectedRegion;
      const matchesQuery = !term || [
        temple.name,
        temple.place,
        temple.tagline,
        temple.category,
        temple.region,
      ].some(value => value.toLowerCase().includes(term));
      return matchesRegion && matchesQuery;
    });
  }, [query, selectedRegion]);

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <Text style={s.kicker}>A LAND OF LIVING STORIES</Text>
      <Text style={s.title}>Explore India</Text>
      <Text style={s.sub}>Find a temple story by name, place or region. You can search without sharing your location.</Text>

      <View style={s.search}>
        <Ionicons name="search" size={18} color={COLORS.muted}/>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search temples, cities or stories"
          placeholderTextColor={COLORS.muted}
          style={s.searchInput}
          returnKeyType="search"
        />
        {query.length > 0 ? <Pressable onPress={() => setQuery("")}><Ionicons name="close-circle" size={18} color={COLORS.muted}/></Pressable> : null}
      </View>

      <Text style={s.heading}>Choose a region</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.regionList}>
        <Pressable onPress={() => setSelectedRegion(null)} style={[s.regionChip, !selectedRegion && s.regionChipActive]}>
          <Text style={[s.regionChipText, !selectedRegion && s.regionChipTextActive]}>All regions</Text>
        </Pressable>
        {regions.map((region, index) => (
          <Pressable key={region} onPress={() => setSelectedRegion(selectedRegion === region ? null : region)} style={[s.regionChip, selectedRegion === region && s.regionChipActive]}>
            <Text style={[s.regionChipText, selectedRegion === region && s.regionChipTextActive]}>{region}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={s.resultsHeader}>
        <Text style={s.heading}>Temple stories</Text>
        <Text style={s.resultCount}>{results.length} places</Text>
      </View>
      {results.map(temple => (
        <Pressable key={temple.id} onPress={() => router.push(`/temple/${temple.id}`)} style={s.temple}>
          <TempleArtwork image={temple.image} style={s.image} iconSize={25}/>
          <View style={{flex:1}}>
            <Text style={s.place}>{temple.place}</Text>
            <Text style={s.name}>{temple.name}</Text>
            <Text style={s.desc}>{temple.tagline}</Text>
            <View style={s.metaRow}>
              <Text style={s.category}>{temple.category}</Text>
              <Text style={s.status}>{temple.contentStatus === "research_preview" ? "Research preview" : "Story in research"}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.muted}/>
        </Pressable>
      ))}
      {results.length === 0 ? (
        <View style={s.empty}>
          <Ionicons name="search-outline" size={28} color={COLORS.saffron}/>
          <Text style={s.emptyTitle}>No story found</Text>
          <Text style={s.emptyText}>Try another temple name, city or region.</Text>
          <Pressable onPress={() => { setQuery(""); setSelectedRegion(null); }}><Text style={s.clear}>Clear search</Text></Pressable>
        </View>
      ) : null}
      <Text style={s.footer}>Stories are published only after source and subject review. More temples and languages are being prepared.</Text>
    </ScrollView>
  );
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:20,paddingTop:26,paddingBottom:35},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:30,fontWeight:"700",color:COLORS.ink,marginTop:7},
  sub:{fontSize:14,lineHeight:21,color:COLORS.muted,marginTop:8,marginBottom:19},
  search:{height:50,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,flexDirection:"row",alignItems:"center",paddingHorizontal:14,gap:10},
  searchInput:{flex:1,fontSize:12,color:COLORS.ink,paddingVertical:0},
  heading:{fontSize:18,fontWeight:"700",color:COLORS.ink,marginTop:27,marginBottom:13},
  regionList:{gap:8,paddingRight:18},
  regionChip:{paddingHorizontal:13,paddingVertical:9,borderRadius:20,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line},
  regionChipActive:{backgroundColor:COLORS.ink,borderColor:COLORS.ink},
  regionChipText:{fontSize:11,color:COLORS.muted,fontWeight:"600"},
  regionChipTextActive:{color:"#FFFFFF"},
  resultsHeader:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  resultCount:{fontSize:11,color:COLORS.muted,marginTop:27,marginBottom:13},
  temple:{flexDirection:"row",gap:12,backgroundColor:COLORS.card,borderRadius:16,padding:10,marginBottom:10,borderWidth:1,borderColor:COLORS.line,alignItems:"center"},
  image:{width:88,height:92,borderRadius:11,backgroundColor:COLORS.saffronLight},
  place:{fontSize:10,color:COLORS.muted,marginTop:2},
  name:{fontSize:14,fontWeight:"700",color:COLORS.ink,marginTop:4},
  desc:{fontSize:11,color:COLORS.muted,marginTop:4,lineHeight:16},
  metaRow:{flexDirection:"row",flexWrap:"wrap",gap:6,marginTop:7},
  category:{fontSize:9,color:COLORS.saffron,fontWeight:"700"},
  status:{fontSize:9,color:COLORS.green,fontWeight:"700"},
  empty:{alignItems:"center",padding:28,backgroundColor:COLORS.card,borderRadius:16,marginTop:10},
  emptyTitle:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:10},
  emptyText:{fontSize:12,color:COLORS.muted,marginTop:5,textAlign:"center"},
  clear:{fontSize:12,color:COLORS.saffron,fontWeight:"700",marginTop:14},
  footer:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:25},
});
