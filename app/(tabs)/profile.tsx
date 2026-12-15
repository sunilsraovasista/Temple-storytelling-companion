import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Modal, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
import { LANGUAGES, useLocale } from "../../src/i18n";

export default function ProfileScreen(){
 const {language,setLanguage,t}=useLocale();
 const [picker,setPicker]=useState(false);
 const rows=[["volume-high-outline",t("audio"),"Narration settings"],["download-outline",t("offline"),"Manage downloads"],["accessibility-outline",t("accessibility"),"Text and playback"],["shield-checkmark-outline",t("privacy"),"Your data and permissions"]];
 const selected=LANGUAGES.find(item=>item.code===language);
 return <View style={s.screen}>
  <Text style={s.kicker}>YOUR ACCOUNT</Text><Text style={s.title}>{t("profile")}</Text>
  <View style={s.avatar}><Ionicons name="person-outline" size={30} color={COLORS.saffron}/></View>
  <Text style={s.name}>{t("welcome")}</Text><Text style={s.sub}>{t("make")}</Text>
  <Pressable accessibilityRole="button" accessibilityLabel={t("selectLanguage")} onPress={()=>setPicker(true)} style={s.row}>
    <Ionicons name="language-outline" size={20} color={COLORS.saffron}/>
    <View style={{flex:1}}><Text style={s.label}>{t("language")}</Text><Text style={s.value}>{selected?.native} · {selected?.label}</Text></View>
    <Ionicons name="chevron-forward" size={17} color={COLORS.muted}/>
  </Pressable>
  {rows.map(([icon,label,value])=><View key={label} style={s.row}><Ionicons name={icon as any} size={20} color={COLORS.saffron}/><View style={{flex:1}}><Text style={s.label}>{label}</Text><Text style={s.value}>{value}</Text></View><Ionicons name="information-circle-outline" size={17} color={COLORS.muted}/></View>)}
  <Text style={s.languageFoot}>12 interface languages available. Story narration and chapter translations are shown only when reviewed content exists; language selection does not fabricate translations.</Text>
  <Modal visible={picker} transparent animationType="slide" onRequestClose={()=>setPicker(false)}>
    <View style={s.modalShade}><View style={s.modal}>
      <View style={s.modalHead}><Text style={s.modalTitle}>{t("selectLanguage")}</Text><Pressable onPress={()=>setPicker(false)} accessibilityLabel="Close language picker"><Ionicons name="close" size={23} color={COLORS.ink}/></Pressable></View>
      <ScrollView>{LANGUAGES.map(item=><Pressable key={item.code} onPress={async()=>{await setLanguage(item.code);setPicker(false)}} style={s.languageRow}>
        <View style={{flex:1}}><Text style={s.native}>{item.native}</Text><Text style={s.english}>{item.label}</Text></View>
        {item.code===language?<Ionicons name="checkmark-circle" size={22} color={COLORS.saffron}/>:<Ionicons name="ellipse-outline" size={20} color={COLORS.line}/>}
      </Pressable>)}</ScrollView>
    </View></View>
  </Modal>
 </View>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.paper,padding:20,paddingTop:28},kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},title:{fontSize:27,fontWeight:"700",color:COLORS.ink,marginTop:7},avatar:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center",alignSelf:"center",marginTop:27},name:{fontSize:16,fontWeight:"700",color:COLORS.ink,textAlign:"center",marginTop:12},sub:{fontSize:12,color:COLORS.muted,textAlign:"center",marginTop:5,marginBottom:24},row:{flexDirection:"row",alignItems:"center",gap:13,backgroundColor:COLORS.card,padding:15,borderRadius:14,borderWidth:1,borderColor:COLORS.line,marginBottom:9},label:{fontSize:13,fontWeight:"700",color:COLORS.ink},value:{fontSize:11,color:COLORS.muted,marginTop:3},languageFoot:{fontSize:11,lineHeight:17,color:COLORS.muted,marginTop:10},modalShade:{flex:1,backgroundColor:"rgba(24,20,16,0.45)",justifyContent:"flex-end"},modal:{maxHeight:"82%",backgroundColor:COLORS.paper,borderTopLeftRadius:24,borderTopRightRadius:24,padding:20},modalHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingBottom:14},modalTitle:{fontSize:20,fontWeight:"700",color:COLORS.ink},languageRow:{flexDirection:"row",alignItems:"center",paddingVertical:14,borderBottomWidth:1,borderBottomColor:COLORS.line},native:{fontSize:16,fontWeight:"700",color:COLORS.ink},english:{fontSize:12,color:COLORS.muted,marginTop:3}});
