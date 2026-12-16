import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { TempleArtwork } from "../../src/components/TempleArtwork";
import { useLocale } from "../../src/i18n";

function SectionTitle({title, action, onAction}: {title:string; action?:string; onAction?:()=>void}) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text>{action&&onAction?<Pressable accessibilityRole="button" onPress={onAction}><Text style={s.action}>{action}</Text></Pressable>:action?<Text style={s.action}>{action}</Text>:null}</View>;
}

export default function HomeScreen() {
  const { t } = useLocale();
  const [search,setSearch] = useState("");
  const [region,setRegion] = useState<string|null>(null);
  const filteredTemples = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return temples.filter(temple => {
      const matchesRegion = !region || temple.region === region;
      const matchesSearch = !term || [temple.name,temple.place,temple.tagline,temple.category,temple.region].some(value => value.toLocaleLowerCase().includes(term));
      return matchesRegion && matchesSearch;
    });
  },[search,region]);
  const featuredTemple = filteredTemples.find(temple => temple.featured) ?? filteredTemples[0];
  const reset = () => { setSearch(""); setRegion(null); };

  return <ScrollView style={s.screen} contentContainerStyle={s.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
    <View style={s.top}>
      <View><Text style={s.eyebrow}>{t("begin").toUpperCase()}</Text><Text style={s.greeting}>{t("welcome")} <Text style={s.wave}>🙏</Text></Text></View>
      <Pressable accessibilityRole="button" accessibilityLabel={t("profileTab")} onPress={()=>router.push("/(tabs)/profile")} style={s.avatar}><Ionicons name="person-outline" size={21} color={COLORS.ink}/></Pressable>
    </View>
    <Text style={s.intro}>{t("intro")}</Text>
    <View style={s.search}>
      <Ionicons name="search" size={19} color={COLORS.muted}/>
      <TextInput accessibilityLabel={t("search")} value={search} onChangeText={setSearch} placeholder={t("search")} placeholderTextColor={COLORS.muted} style={s.searchInput} returnKeyType="search"/>
      {search.length>0?<Pressable accessibilityRole="button" accessibilityLabel={t("seeAll")} onPress={()=>setSearch("")}><Ionicons name="close-circle" size={18} color={COLORS.muted}/></Pressable>:null}
    </View>

    {featuredTemple?<Pressable accessibilityRole="button" onPress={()=>router.push(`/temple/${featuredTemple.id}`)} style={s.hero}>
      <TempleArtwork image={featuredTemple.image} style={StyleSheet.absoluteFillObject} iconSize={44}/>
      <View style={s.heroShade}/>
      <View style={s.heroContent}><Text style={s.heroTag}>{t("begin").toUpperCase()}</Text><Text style={s.heroTitle}>{featuredTemple.name}</Text><Text style={s.heroSub}>{featuredTemple.tagline}</Text><View style={s.heroButton}><Text style={s.heroButtonText}>{t("explore")}</Text><Ionicons name="arrow-forward" size={16} color={COLORS.ink}/></View></View>
    </Pressable>:null}

    {!search.trim()&&!region&&temples.some(temple=>temple.id==="kashi")?<><SectionTitle title={t("continue")}/><Pressable style={s.continueCard} onPress={()=>router.push("/temple/kashi")}><View style={s.playCircle}><Ionicons name="book-outline" size={18} color={COLORS.card}/></View><View style={{flex:1}}><Text style={s.cardTitle}>{t("kashi")}</Text><Text style={s.cardSub}>{t("chapter2")}</Text></View><Ionicons name="arrow-forward" size={17} color={COLORS.saffron}/></Pressable></>:null}

    <SectionTitle title={t("stories")} action={search||region?t("seeAll"):t("exploreAll")} onAction={reset}/>
    {filteredTemples.length>0?<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:14,paddingRight:20}}>
      {filteredTemples.filter(temple=>temple.featured).map(temple=><Pressable key={temple.id} onPress={()=>router.push(`/temple/${temple.id}`)} style={s.templeCard}><TempleArtwork image={temple.image} style={s.templeImage} iconSize={24}/><Text style={s.templePlace}>{temple.place}</Text><Text style={s.templeName}>{temple.name}</Text><Text style={s.templeTag}>{temple.tagline}</Text><View style={s.meta}><Text style={s.metaText}>{temple.category}</Text><Text style={s.metaText}>· {temple.duration}</Text></View></Pressable>)}
    </ScrollView>:<View style={s.empty}><Text style={s.emptyTitle}>{t("noMatches")}</Text><Text style={s.emptyText}>{t("noMatchesHint")}</Text><Pressable accessibilityRole="button" onPress={reset}><Text style={s.clear}>{t("seeAll")}</Text></Pressable></View>}

    <SectionTitle title={t("regions")}/>
    <View style={s.regionGrid}>
      {[{value:"North India",label:t("northRegion"),icon:"🏔️"},{value:"South India",label:t("southRegion"),icon:"🪷"}].map(item=><Pressable key={item.value} accessibilityRole="button" accessibilityState={{selected:region===item.value}} onPress={()=>setRegion(current=>current===item.value?null:item.value)} style={[s.region,region===item.value&&s.regionSelected]}><Text style={s.regionIcon}>{item.icon}</Text><Text style={s.regionText}>{item.label}</Text><Ionicons name={region===item.value?"checkmark-circle":"arrow-forward"} size={15} color={COLORS.saffron}/></Pressable>)}
    </View>
    <Text style={s.footer}>{t("previewOnly")}</Text>
  </ScrollView>;
}

const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.paper},content:{paddingHorizontal:20,paddingTop:22,paddingBottom:30},
 top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},eyebrow:{fontSize:10,letterSpacing:2,color:COLORS.muted,fontWeight:"700"},greeting:{fontSize:27,color:COLORS.ink,fontWeight:"700",marginTop:4},wave:{fontSize:21},avatar:{width:43,height:43,borderRadius:22,backgroundColor:COLORS.card,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:COLORS.line},
 intro:{fontSize:16,lineHeight:24,color:COLORS.muted,marginTop:18,marginBottom:17},search:{height:51,borderRadius:15,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",paddingHorizontal:15,gap:10},searchInput:{flex:1,color:COLORS.ink,fontSize:13,paddingVertical:0},
 hero:{height:250,borderRadius:22,overflow:"hidden",marginTop:22,justifyContent:"flex-end"},heroShade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,17,13,0.45)"},heroContent:{padding:20},heroTag:{color:"#F5D7B5",fontSize:9,letterSpacing:2,fontWeight:"700"},heroTitle:{color:"#FFF9EF",fontSize:25,lineHeight:31,fontWeight:"700",marginTop:8},heroSub:{color:"#F8EEE1",fontSize:12,lineHeight:18,marginTop:7,maxWidth:270},heroButton:{alignSelf:"flex-start",marginTop:13,backgroundColor:"#FFF8EE",paddingHorizontal:14,paddingVertical:10,borderRadius:30,flexDirection:"row",alignItems:"center",gap:9},heroButtonText:{fontSize:12,fontWeight:"700",color:COLORS.ink},
 sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:27,marginBottom:13},sectionTitle:{fontSize:19,fontWeight:"700",color:COLORS.ink},action:{fontSize:12,color:COLORS.saffron,fontWeight:"700"},
 continueCard:{backgroundColor:COLORS.card,borderRadius:18,padding:14,flexDirection:"row",alignItems:"center",gap:12,borderWidth:1,borderColor:COLORS.line},playCircle:{width:40,height:40,borderRadius:20,backgroundColor:COLORS.saffron,alignItems:"center",justifyContent:"center"},cardTitle:{fontSize:13,fontWeight:"700",color:COLORS.ink},cardSub:{fontSize:11,color:COLORS.muted,marginTop:4},
 templeCard:{width:218,backgroundColor:COLORS.card,borderRadius:18,padding:10,borderWidth:1,borderColor:COLORS.line},templeImage:{height:122,width:"100%",borderRadius:12,backgroundColor:COLORS.saffronLight},templePlace:{fontSize:10,color:COLORS.muted,marginTop:10},templeName:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:3},templeTag:{fontSize:11,color:COLORS.muted,lineHeight:16,marginTop:4,minHeight:32},meta:{flexDirection:"row",gap:6,marginTop:8},metaText:{fontSize:10,color:COLORS.saffron,fontWeight:"600"},
 regionGrid:{flexDirection:"row",flexWrap:"wrap",gap:10},region:{width:"48%",backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,padding:13,flexDirection:"row",alignItems:"center",gap:8},regionSelected:{backgroundColor:"#F3EDE2",borderColor:COLORS.saffron},regionIcon:{fontSize:18},regionText:{fontSize:11,color:COLORS.ink,fontWeight:"600",flex:1},empty:{backgroundColor:COLORS.card,borderRadius:14,padding:18,borderWidth:1,borderColor:COLORS.line},emptyTitle:{fontSize:14,fontWeight:"700",color:COLORS.ink},emptyText:{fontSize:12,lineHeight:18,color:COLORS.muted,marginTop:6},clear:{fontSize:12,color:COLORS.saffron,fontWeight:"700",marginTop:10},footer:{textAlign:"center",fontSize:11,color:COLORS.muted,marginTop:28}
});
