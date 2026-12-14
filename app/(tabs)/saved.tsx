import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
export default function SavedScreen(){return <View style={s.screen}><View style={s.icon}><Ionicons name="bookmark-outline" size={28} color={COLORS.saffron}/></View><Text style={s.title}>Your saved stories</Text><Text style={s.sub}>Keep the temple stories you love close. Save a temple or chapter and it will appear here.</Text></View>}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.paper,alignItems:"center",justifyContent:"center",padding:34},icon:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},title:{fontSize:21,fontWeight:"700",color:COLORS.ink,marginTop:20},sub:{fontSize:13,lineHeight:20,color:COLORS.muted,textAlign:"center",marginTop:9}});