import React from "react";
import { ScrollView, View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
export default function ExploreScreen() {
 return <ScrollView style={s.screen} contentContainerStyle={s.content}>
  <Text style={s.kicker}>A LAND OF LIVING STORIES</Text><Text style={s.title}>Explore India</Text><Text style={s.sub}>Travel through the stories, traditions and sacred places of India.</Text>
  <Pressable accessibilityRole="button" accessibilityLabel="Search temples, cities or regions" onPress={() => router.push("/search")} style={s.search}><Ionicons name="search" size={18} color={COLORS.muted}/><Text style={s.searchText}>Search temples, cities or regions</Text></Pressable>
  <Text style={s.heading}>Choose a region</Text>
  {["North India","South India","East India","West India","Central India"].map((r,i)=><Pressable key={r} style={s.region}><View style={s.regionIcon}><Text>{["🏔️","🪷","🌿","🛕","🌄"][i]}</Text></View><View style={{flex:1}}><Text style={s.regionTitle}>{r}</Text><Text style={s.regionSub}>Explore temples and their stories</Text></View><Ionicons name="chevron-forward" size={18} color={COLORS.muted}/></Pressable>)}
  <Text style={s.heading}>Featured temple stories</Text>
  {temples.map(t=><Pressable key={t.id} onPress={() => router.push(`/temple/${t.id}`)} style={s.temple}><Image source={{uri:t.image}} style={s.image}/><View style={{flex:1}}><Text style={s.place}>{t.place}</Text><Text style={s.name}>{t.name}</Text><Text style={s.desc}>{t.tagline}</Text></View></Pressable>)}
 </ScrollView>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.paper},content:{padding:20,paddingTop:26,paddingBottom:35},kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},title:{fontSize:30,fontWeight:"700",color:COLORS.ink,marginTop:7},sub:{fontSize:14,lineHeight:21,color:COLORS.muted,marginTop:8,marginBottom:19},search:{height:50,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:14,flexDirection:"row",alignItems:"center",paddingHorizontal:14,gap:10},searchText:{fontSize:12,color:COLORS.muted},heading:{fontSize:18,fontWeight:"700",color:COLORS.ink,marginTop:27,marginBottom:13},region:{backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:15,padding:12,flexDirection:"row",alignItems:"center",gap:12,marginBottom:9},regionIcon:{width:42,height:42,borderRadius:12,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},regionTitle:{fontSize:13,fontWeight:"700",color:COLORS.ink},regionSub:{fontSize:11,color:COLORS.muted,marginTop:3},temple:{flexDirection:"row",gap:12,backgroundColor:COLORS.card,borderRadius:16,padding:10,marginBottom:10,borderWidth:1,borderColor:COLORS.line},image:{width:92,height:92,borderRadius:11,backgroundColor:COLORS.saffronLight},place:{fontSize:10,color:COLORS.muted,marginTop:4},name:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:4},desc:{fontSize:11,color:COLORS.muted,marginTop:4,lineHeight:16}});
