import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { TempleArtwork } from "../../src/components/TempleArtwork";
import { useLocale } from "../../src/i18n";

const regions = [...new Set(temples.map(temple=>temple.region))];
const regionText = (region:string,t:(key:any)=>string) => region==="North India"?t("northRegion"):region==="South India"?t("southRegion"):region;

export default function ExploreScreen() {
  const { t } = useLocale();
  const params = useLocalSearchParams<{ region?: string }>();
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(params.region ?? null);

  useEffect(() => {
    if (params.region) setSelectedRegion(params.region);
  }, [params.region]);

  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return temples.filter(temple => {
      const matchesRegion = !selectedRegion || temple.region === selectedRegion;
      const matchesQuery = !term || [
        temple.name, temple.place, temple.tagline, temple.category, temple.region,
      ].some(value => value.toLocaleLowerCase().includes(term));
      return matchesRegion && matchesQuery;
    });
  }, [query, selectedRegion]);

  const clear = () => { setQuery(""); setSelectedRegion(null); };

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <Text style={s.kicker}>{t("begin").toUpperCase()}</Text>
      <Text style={s.title}>{t("exploreTab")}</Text>
      <Text style={s.sub}>{t("intro")}</Text>

      <View style={s.search}>
        <Ionicons name="search" size={18} color={COLORS.muted}/>
        <TextInput accessibilityLabel={t("search")} value={query} onChangeText={setQuery} placeholder={t("search")} placeholderTextColor={COLORS.muted} style={s.searchInput} returnKeyType="search"/>
        {query.length>0?<Pressable accessibilityRole="button" accessibilityLabel={t("seeAll")} onPress={()=>setQuery("")}><Ionicons name="close-circle" size={18} color={COLORS.muted}/></Pressable>:null}
      </View>

      <Text style={s.heading}>{t("regions")}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.regionList}>
        <Pressable accessibilityRole="button" accessibilityState={{selected:!selectedRegion}} onPress={()=>setSelectedRegion(null)} style={[s.regionChip,!selectedRegion&&s.regionChipActive]}>
          <Text style={[s.regionChipText,!selectedRegion&&s.regionChipTextActive]}>{t("seeAll")}</Text>
        </Pressable>
        {regions.map(region=>(
          <Pressable key={region} accessibilityRole="button" accessibilityState={{selected:selectedRegion===region}} onPress={()=>setSelectedRegion(selectedRegion===region?null:region)} style={[s.regionChip,selectedRegion===region&&s.regionChipActive]}>
            <Text style={[s.regionChipText,selectedRegion===region&&s.regionChipTextActive]}>{regionText(region,t)}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={s.resultsHeader}>
        <Text style={s.heading}>{t("stories")}</Text>
        <Text style={s.resultCount}>{results.length}</Text>
      </View>
      {results.map(temple=>(
        <Pressable key={temple.id} accessibilityRole="button" accessibilityLabel={`${temple.name}, ${temple.place}`} onPress={()=>router.push(`/temple/${temple.id}`)} style={s.temple}>
          <TempleArtwork image={temple.image} style={s.image} iconSize={25}/>
          <View style={{flex:1,minWidth:0}}>
            <Text style={s.place}>{temple.place}</Text>
            <Text style={s.name}>{temple.name}</Text>
            <Text style={s.desc}>{temple.tagline}</Text>
            <View style={s.metaRow}>
              <Text style={s.category}>{temple.category}</Text>
              <Text style={s.status}>{temple.contentStatus==="research_preview"?t("previewOnly") :t("researchPreview")}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.muted}/>
        </Pressable>
      ))}
      {results.length===0?<View style={s.empty}>
        <Ionicons name="search-outline" size={28} color={COLORS.saffron}/>
        <Text style={s.emptyTitle}>{t("noMatches")}</Text>
        <Text style={s.emptyText}>{t("noMatchesHint")}</Text>
        <Pressable accessibilityRole="button" onPress={clear}><Text style={s.clear}>{t("seeAll")}</Text></Pressable>
      </View>:null}
      <Text style={s.footer}>{t("previewOnly")}</Text>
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
  image:{width:88,height:88,borderRadius:11,backgroundColor:COLORS.saffronLight},
  place:{fontSize:10,color:COLORS.muted,marginTop:4},
  name:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:3},
  desc:{fontSize:11,color:COLORS.muted,lineHeight:16,marginTop:4},
  metaRow:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:7},
  category:{fontSize:10,color:COLORS.saffron,fontWeight:"700"},
  status:{fontSize:10,color:COLORS.muted},
  empty:{backgroundColor:COLORS.card,borderRadius:16,borderWidth:1,borderColor:COLORS.line,padding:20,alignItems:"center"},
  emptyTitle:{fontSize:14,fontWeight:"700",color:COLORS.ink,marginTop:9},
  emptyText:{fontSize:12,lineHeight:18,color:COLORS.muted,textAlign:"center",marginTop:6},
  clear:{fontSize:12,color:COLORS.saffron,fontWeight:"700",marginTop:12},
  footer:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:18}
});
