import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
import { useLocale } from "../../src/i18n";
export default function SavedScreen(){const {t}=useLocale();return <View style={s.screen}><View style={s.icon}><Ionicons name="bookmark-outline" size={28} color={COLORS.saffron}/></View><Text style={s.title}>{t("saved")}</Text><Text style={s.sub}>{t("savedHint")}</Text></View>}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.paper,alignItems:"center",justifyContent:"center",padding:34},icon:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},title:{fontSize:21,fontWeight:"700",color:COLORS.ink,marginTop:20},sub:{fontSize:13,lineHeight:20,color:COLORS.muted,textAlign:"center",marginTop:9}});
