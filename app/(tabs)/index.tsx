import React from "react";
import { ScrollView, View, Text, Image, Pressable, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { useLocale } from "../../src/i18n";

function SectionTitle({title, action, onAction}: {title:string; action?:string; onAction?:()=>void}) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text>{action&&onAction?<Pressable accessibilityRole="button" onPress={onAction}><Text style={s.action}>{action}</Text></Pressable>:action?<Text style={s.action}>{action}</Text>:null}</View>;
}
export default function HomeScreen() {
  const { t } = useLocale();
  const [search,setSearch]=React.useState("");
  const [regionFilter,setRegionFilter]=React.useState<"north"|"south"|"east"|"west"|null>(null);
  const regionForTemple=(id:string):"north"|"south"|null=>id==="kashi"?"north":id==="mantralayam"||id==="hampi"?"south":null;
  const normalizedSearch=search.trim().toLowerCase();
  const filteredTemples=temples.filter(item=>(!regionFilter||regionForTemple(item.id)===regionFilter)&&(!normalizedSearch||[item.name,item.place,item.tagline,item.category].some(value=>value.toLowerCase().includes(normalizedSearch))));
  const featuredTemple=filteredTemples[0];
  return <ScrollView style={s.screen} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
    <View style={s.top}><View><Text style={s.eyebrow}>YOUR STORY JOURNEY</Text><Text style={s.greeting}>{t("namaste")} <Text style={s.wave}>🙏</Text></Text></View><Pressable accessibilityRole="button" accessibilityLabel={t("profileTab")} onPress={()=>router.push("/profile")} style={s.avatar}><Ionicons name="person-outline" size={21} color={COLORS.ink}/></Pressable></View>
    <Text style={s.intro}>{t("intro")}</Text>
    <View style={s.search}><Ionicons name="search" size={19} color={COLORS.muted}/><TextInput accessibilityLabel={t("search")} value={search} onChangeText={setSearch} placeholder={t("search")} placeholderTextColor={COLORS.muted} style={s.searchInput}/>{search.length>0?<Pressable onPress={()=>setSearch("")} accessibilityLabel="Clear search"><Ionicons name="close-circle" size={18} color={COLORS.muted}/></Pressable>:null}</View>
    {featuredTemple?<View style={s.hero}>
      <Image source={{uri: featuredTemple.image}} style={StyleSheet.absoluteFillObject} />
      <View style={s.heroShade}/>
      <View style={s.heroContent}><Text style={s.heroTag}>{t("begin").toUpperCase()}</Text><Text style={s.heroTitle}>{featuredTemple.name}</Text><Text style={s.heroSub}>{featuredTemple.tagline}</Text><Pressable accessibilityRole="button" onPress={()=>router.push(`/temple/${featuredTemple.id}`)} style={s.heroButton}><Text style={s.heroButtonText}>{t("explore")}</Text><Ionicons name="arrow-forward" size={16} color={COLORS.ink}/></Pressable></View>
    </View>:null}
    <SectionTitle title={t("stories")} action={t("exploreAll")} onAction={()=>{setSearch("");setRegionFilter(null)}}/>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:14,paddingRight:20}}>
      {filteredTemples.map(t=><Pressable key={t.id} onPress={() => router.push(`/temple/${t.id}`)} style={s.templeCard}><Image source={{uri:t.image}} style={s.templeImage}/><Text style={s.templePlace}>{t.place}</Text><Text style={s.templeName}>{t.name}</Text><Text style={s.templeTag}>{t.tagline}</Text><View style={s.meta}><Text style={s.metaText}>{t.category}</Text><Text style={s.metaText}>· {t.duration}</Text></View></Pressable>)}
    </ScrollView>
    {filteredTemples.length===0?<Text style={s.empty}>No temple story previews match this search and region yet. Clear the filters to see the current sample set.</Text>:null}
    <SectionTitle title={t("regions")} action="Reset" onAction={()=>{setRegionFilter(null);setSearch("")}}/>
    <View style={s.regionGrid}>{([{key:"north",label:t("northRegion"),icon:"🏔️"},{key:"south",label:t("southRegion"),icon:"🪷"},{key:"east",label:t("eastRegion"),icon:"🌿"},{key:"west",label:t("westRegion"),icon:"🛕"}] as const).map(item=><Pressable key={item.key} accessibilityRole="button" accessibilityState={{selected:regionFilter===item.key}} onPress={()=>setRegionFilter(current=>current===item.key?null:item.key)} style={[s.region,regionFilter===item.key&&s.regionSelected]}><Text style={s.regionIcon}>{item.icon}</Text><Text style={s.regionText}>{item.label}</Text><Ionicons name={regionFilter===item.key?"checkmark-circle":"arrow-forward"} size={15} color={COLORS.saffron}/></Pressable>)}</View>
    <Text style={s.footer}>Sample story previews only · publication depends on research, review and temple rules.</Text>
  </ScrollView>;
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.paper},content:{paddingHorizontal:20,paddingTop:22,paddingBottom:30},
 top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},eyebrow:{fontSize:10,letterSpacing:2,color:COLORS.muted,fontWeight:"700"},greeting:{fontSize:27,color:COLORS.ink,fontWeight:"700",marginTop:4},wave:{fontSize:21},avatar:{width:43,height:43,borderRadius:22,backgroundColor:COLORS.card,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:COLORS.line},
 intro:{fontSize:16,lineHeight:24,color:COLORS.muted,marginTop:18,marginBottom:17},search:{height:51,borderRadius:15,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",paddingHorizontal:15,gap:10},searchText:{flex:1,color:COLORS.muted,fontSize:13},searchInput:{flex:1,color:COLORS.ink,fontSize:13,paddingVertical:0},empty:{fontSize:12,lineHeight:18,color:COLORS.muted,marginTop:12},
 hero:{height:250,borderRadius:22,overflow:"hidden",marginTop:22,justifyContent:"flex-end"},heroShade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,17,13,0.45)"},heroContent:{padding:20},heroTag:{color:"#F5D7B5",fontSize:9,letterSpacing:2,fontWeight:"700"},heroTitle:{color:"#FFF9EF",fontSize:29,lineHeight:34,fontWeight:"700",marginTop:8},heroSub:{color:"#F8EEE1",fontSize:12,lineHeight:18,marginTop:7,maxWidth:270},heroButton:{alignSelf:"flex-start",marginTop:13,backgroundColor:"#FFF8EE",paddingHorizontal:14,paddingVertical:10,borderRadius:30,flexDirection:"row",alignItems:"center",gap:9},heroButtonText:{fontSize:12,fontWeight:"700",color:COLORS.ink},
 sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:27,marginBottom:13},sectionTitle:{fontSize:19,fontWeight:"700",color:COLORS.ink},action:{fontSize:12,color:COLORS.saffron,fontWeight:"700"},
 continueCard:{backgroundColor:COLORS.card,borderRadius:18,padding:14,flexDirection:"row",alignItems:"center",gap:12,borderWidth:1,borderColor:COLORS.line},playCircle:{width:40,height:40,borderRadius:20,backgroundColor:COLORS.saffron,alignItems:"center",justifyContent:"center"},cardTitle:{fontSize:13,fontWeight:"700",color:COLORS.ink},cardSub:{fontSize:11,color:COLORS.muted,marginTop:4},progress:{height:3,backgroundColor:COLORS.line,borderRadius:4,marginTop:9},progressFill:{height:3,width:"42%",backgroundColor:COLORS.saffron,borderRadius:4},duration:{fontSize:10,color:COLORS.muted},
 templeCard:{width:218,backgroundColor:COLORS.card,borderRadius:18,padding:10,borderWidth:1,borderColor:COLORS.line},templeImage:{height:122,width:"100%",borderRadius:12,backgroundColor:COLORS.saffronLight},templePlace:{fontSize:10,color:COLORS.muted,marginTop:10},templeName:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:3},templeTag:{fontSize:11,color:COLORS.muted,lineHeight:16,marginTop:4,minHeight:32},meta:{flexDirection:"row",gap:6,marginTop:8},metaText:{fontSize:10,color:COLORS.saffron,fontWeight:"600"},
 regionGrid:{flexDirection:"row",flexWrap:"wrap",gap:10},region:{width:"48%",backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,padding:13,flexDirection:"row",alignItems:"center",gap:8},regionSelected:{backgroundColor:"#F3EDE2",borderColor:COLORS.saffron},regionIcon:{fontSize:18},regionText:{fontSize:11,color:COLORS.ink,fontWeight:"600",flex:1},footer:{textAlign:"center",fontSize:11,color:COLORS.muted,marginTop:28}
});