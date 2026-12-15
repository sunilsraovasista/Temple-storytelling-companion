import React from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { TempleArtwork } from "../../src/components/TempleArtwork";

function SectionTitle({title, action}: {title:string; action?:string}) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text>{action ? <Text style={s.action}>{action}</Text> : null}</View>;
}
export default function HomeScreen() {
  return <ScrollView style={s.screen} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
    <View style={s.top}><View><Text style={s.eyebrow}>YOUR STORY JOURNEY</Text><Text style={s.greeting}>Namaste <Text style={s.wave}>🙏</Text></Text></View><Pressable style={s.avatar}><Ionicons name="person-outline" size={21} color={COLORS.ink}/></Pressable></View>
    <Text style={s.intro}>Every temple has a story.{ "\n" }Discover the ones waiting for you.</Text>
    <Pressable style={s.search} onPress={() => router.push("/(tabs)/explore")}><Ionicons name="search" size={19} color={COLORS.muted}/><Text style={s.searchText}>Search a temple or a story</Text><Ionicons name="options-outline" size={19} color={COLORS.muted}/></Pressable>
    <Pressable style={s.hero} onPress={() => router.push("/temple/kashi")}>
      <TempleArtwork image={temples[0].image} style={StyleSheet.absoluteFillObject} iconSize={44}/>
      <View style={s.heroShade}/>
      <View style={s.heroContent}><Text style={s.heroTag}>A STORY TO BEGIN WITH</Text><Text style={s.heroTitle}>The stories{ "\n" }of Kashi</Text><Text style={s.heroSub}>Explore the name, sacred tradition and riverfront setting of Shri Kashi Vishwanath.</Text><View style={s.heroButton}><Text style={s.heroButtonText}>Explore the story</Text><Ionicons name="arrow-forward" size={16} color={COLORS.ink}/></View></View>
    </Pressable>
    <SectionTitle title="Begin a story journey" action="Explore all"/>
    <Pressable style={s.continueCard} onPress={() => router.push("/temple/kashi")}><View style={s.playCircle}><Ionicons name="book-outline" size={18} color={COLORS.card}/></View><View style={{flex:1}}><Text style={s.cardTitle}>Start with Shri Kashi Vishwanath</Text><Text style={s.cardSub}>3 source-linked research-preview chapters</Text></View><Ionicons name="arrow-forward" size={17} color={COLORS.saffron}/></Pressable>
    <SectionTitle title="Stories worth knowing" action="Explore all"/>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:14,paddingRight:20}}>
      {temples.filter(t=>t.featured).map(t=><Pressable key={t.id} onPress={() => router.push(`/temple/${t.id}`)} style={s.templeCard}><TempleArtwork image={t.image} style={s.templeImage} iconSize={24}/><Text style={s.templePlace}>{t.place}</Text><Text style={s.templeName}>{t.name}</Text><Text style={s.templeTag}>{t.tagline}</Text><View style={s.meta}><Text style={s.metaText}>{t.category}</Text><Text style={s.metaText}>· {t.duration}</Text></View></Pressable>)}
    </ScrollView>
    <SectionTitle title="Explore by region"/>
    <View style={s.regionGrid}>{["North India","South India","East India","West India"].map((v,i)=><Pressable key={v} onPress={() => router.push({pathname:"/(tabs)/explore",params:{region:v}})} style={s.region}><Text style={s.regionIcon}>{["🏔️","🪷","🌿","🛕"][i]}</Text><Text style={s.regionText}>{v}</Text><Ionicons name="arrow-forward" size={15} color={COLORS.saffron}/></Pressable>)}</View>
    <Text style={s.footer}>Stories that bring every visit closer to its meaning.</Text>
  </ScrollView>;
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.paper},content:{paddingHorizontal:20,paddingTop:22,paddingBottom:30},
 top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},eyebrow:{fontSize:10,letterSpacing:2,color:COLORS.muted,fontWeight:"700"},greeting:{fontSize:27,color:COLORS.ink,fontWeight:"700",marginTop:4},wave:{fontSize:21},avatar:{width:43,height:43,borderRadius:22,backgroundColor:COLORS.card,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:COLORS.line},
 intro:{fontSize:16,lineHeight:24,color:COLORS.muted,marginTop:18,marginBottom:17},search:{height:51,borderRadius:15,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",paddingHorizontal:15,gap:10},searchText:{flex:1,color:COLORS.muted,fontSize:13},
 hero:{height:250,borderRadius:22,overflow:"hidden",marginTop:22,justifyContent:"flex-end"},heroShade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,17,13,0.45)"},heroContent:{padding:20},heroTag:{color:"#F5D7B5",fontSize:9,letterSpacing:2,fontWeight:"700"},heroTitle:{color:"#FFF9EF",fontSize:29,lineHeight:34,fontWeight:"700",marginTop:8},heroSub:{color:"#F8EEE1",fontSize:12,lineHeight:18,marginTop:7,maxWidth:270},heroButton:{alignSelf:"flex-start",marginTop:13,backgroundColor:"#FFF8EE",paddingHorizontal:14,paddingVertical:10,borderRadius:30,flexDirection:"row",alignItems:"center",gap:9},heroButtonText:{fontSize:12,fontWeight:"700",color:COLORS.ink},
 sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:27,marginBottom:13},sectionTitle:{fontSize:19,fontWeight:"700",color:COLORS.ink},action:{fontSize:12,color:COLORS.saffron,fontWeight:"700"},
 continueCard:{backgroundColor:COLORS.card,borderRadius:18,padding:14,flexDirection:"row",alignItems:"center",gap:12,borderWidth:1,borderColor:COLORS.line},playCircle:{width:40,height:40,borderRadius:20,backgroundColor:COLORS.saffron,alignItems:"center",justifyContent:"center"},cardTitle:{fontSize:13,fontWeight:"700",color:COLORS.ink},cardSub:{fontSize:11,color:COLORS.muted,marginTop:4},progress:{height:3,backgroundColor:COLORS.line,borderRadius:4,marginTop:9},progressFill:{height:3,width:"42%",backgroundColor:COLORS.saffron,borderRadius:4},duration:{fontSize:10,color:COLORS.muted},
 templeCard:{width:218,backgroundColor:COLORS.card,borderRadius:18,padding:10,borderWidth:1,borderColor:COLORS.line},templeImage:{height:122,width:"100%",borderRadius:12,backgroundColor:COLORS.saffronLight},templePlace:{fontSize:10,color:COLORS.muted,marginTop:10},templeName:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:3},templeTag:{fontSize:11,color:COLORS.muted,lineHeight:16,marginTop:4,minHeight:32},meta:{flexDirection:"row",gap:6,marginTop:8},metaText:{fontSize:10,color:COLORS.saffron,fontWeight:"600"},
 regionGrid:{flexDirection:"row",flexWrap:"wrap",gap:10},region:{width:"48%",backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,padding:13,flexDirection:"row",alignItems:"center",gap:8},regionIcon:{fontSize:18},regionText:{fontSize:11,color:COLORS.ink,fontWeight:"600",flex:1},footer:{textAlign:"center",fontSize:11,color:COLORS.muted,marginTop:28}
});