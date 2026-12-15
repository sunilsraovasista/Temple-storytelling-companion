import React from "react";
import { ScrollView, View, Text, Image, Pressable, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { useLocale } from "../../src/i18n";
import { getSavedTempleIds, setTempleSaved } from "../../src/saved";

const chapters = [
  { title: "A place through time", note: "Origins and historical setting", minutes: "" },
  { title: "The sacred significance", note: "Beliefs, traditions and meaning", minutes: "" },
  { title: "Stories carried through generations", note: "Traditional accounts and local memory", minutes: "" },
  { title: "Architecture and living heritage", note: "What to notice and understand", minutes: "" }
];
export default function TempleDetailScreen() {
  const { language, t } = useLocale();
  const { id } = useLocalSearchParams<{id:string}>();
  const temple = temples.find(item => item.id === id);
  const [isSaved, setIsSaved] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  React.useEffect(() => {
    if (!temple) return;
    let active = true;
    getSavedTempleIds().then(ids => { if (active) setIsSaved(ids.includes(temple.id)); });
    return () => { active = false; };
  }, [temple?.id]);
  const toggleSaved = async () => {
    if (!temple || saving) return;
    setSaving(true);
    try {
      const next = await setTempleSaved(temple.id, !isSaved);
      setIsSaved(next.includes(temple.id));
    } catch {
      Alert.alert(t("saved"), t("saveFailed"));
    } finally {
      setSaving(false);
    }
  };
  if (!temple) return <View style={s.screen}><Text style={s.title}>Story not found</Text><Pressable onPress={()=>router.back()}><Text style={s.link}>Go back</Text></Pressable></View>;
  return <ScrollView style={s.screen} contentContainerStyle={{paddingBottom:35}}>
    <View style={s.cover}><Image source={{uri:temple.image}} style={StyleSheet.absoluteFillObject}/><View style={s.shade}/><Pressable onPress={()=>router.back()} style={s.back}><Ionicons name="arrow-back" size={21} color="#fff"/></Pressable><View style={s.coverText}><Text style={s.kicker}>{temple.category.toUpperCase()}</Text><Text style={s.coverTitle}>{temple.name}</Text><Text style={s.location}><Ionicons name="location-outline" size={13}/> {temple.place}</Text></View></View>
    <View style={s.body}>
      <Text style={s.tagline}>{temple.tagline}</Text>
      <Pressable accessibilityRole="button" accessibilityState={{selected:isSaved,disabled:saving}} disabled={saving} onPress={toggleSaved} style={s.saveButton}>
        <Ionicons name={isSaved ? "bookmark" : "bookmark-outline"} size={18} color={COLORS.saffron}/>
        <Text style={s.saveButtonText}>{isSaved ? t("removeSavedStory") : t("saveStory")}</Text>
      </Pressable>
      <Text style={s.paragraph}>Every sacred place carries layers of history, faith and living tradition. Begin with a short introduction, then explore the chapters at your own pace.</Text>
      <View style={s.notice}><Ionicons name="information-circle-outline" size={19} color={COLORS.green}/><Text style={s.noticeText}>Story content is being researched and reviewed. Historical evidence and traditional accounts will be clearly distinguished in published chapters.</Text></View>
      <View style={s.contentLanguage}><Text style={s.contentLanguageText}>Story text: English preview · Interface language: {language.toUpperCase()}. Reviewed chapter translations are not yet available in this preview.</Text></View>
    <View style={s.row}><Text style={s.section}>{t("chapters")}</Text><Text style={s.count}>4 planned sections</Text></View>
      {chapters.map((chapter,index)=><View key={chapter.title} style={s.chapter}><View style={s.number}><Text style={s.numberText}>{String(index+1).padStart(2,"0")}</Text></View><View style={{flex:1}}><Text style={s.chapterTitle}>{chapter.title}</Text><Text style={s.chapterNote}>{chapter.note}</Text></View></View>)}
      <View style={[s.listen,s.listenDisabled]} accessibilityRole="text"><Ionicons name="headset-outline" size={19} color={COLORS.muted}/><Text style={[s.listenText,s.listenTextDisabled]}>Audio narration will be published after content review.</Text></View>
      <Text style={s.small}>{t("beforeAfter")} Always follow the temple's rules about mobile phone use.</Text>
    </View>
  </ScrollView>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.paper},cover:{height:310,justifyContent:"flex-end"},shade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,17,13,0.42)"},back:{position:"absolute",top:52,left:20,width:42,height:42,borderRadius:21,backgroundColor:"rgba(0,0,0,0.25)",alignItems:"center",justifyContent:"center"},coverText:{padding:22},kicker:{fontSize:10,letterSpacing:2,color:"#F4D9BA",fontWeight:"700"},coverTitle:{fontSize:31,lineHeight:37,color:"#fff",fontWeight:"700",marginTop:8},location:{fontSize:12,color:"#fff",marginTop:7},body:{padding:20},contentLanguage:{backgroundColor:"#F3EDE2",borderRadius:12,padding:12,marginTop:16},contentLanguageText:{fontSize:11,lineHeight:17,color:"#6D563D"},listenDisabled:{backgroundColor:COLORS.line},listenTextDisabled:{color:COLORS.muted},tagline:{fontSize:21,lineHeight:28,fontWeight:"700",color:COLORS.ink},saveButton:{alignSelf:"flex-start",flexDirection:"row",alignItems:"center",gap:8,paddingHorizontal:15,paddingVertical:10,borderRadius:22,borderWidth:1,borderColor:COLORS.line,backgroundColor:COLORS.card,marginTop:13},saveButtonText:{fontSize:12,fontWeight:"700",color:COLORS.ink},paragraph:{fontSize:13,lineHeight:21,color:COLORS.muted,marginTop:12},notice:{flexDirection:"row",gap:9,padding:13,backgroundColor:"#EEF1E9",borderRadius:13,marginTop:17},noticeText:{flex:1,fontSize:11,lineHeight:17,color:"#53634A"},row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:27,marginBottom:12},section:{fontSize:18,fontWeight:"700",color:COLORS.ink},count:{fontSize:11,color:COLORS.muted},chapter:{backgroundColor:COLORS.card,borderRadius:15,borderWidth:1,borderColor:COLORS.line,padding:13,flexDirection:"row",alignItems:"center",gap:12,marginBottom:9},number:{width:39,height:39,borderRadius:12,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},numberText:{fontSize:12,color:COLORS.saffron,fontWeight:"700"},chapterTitle:{fontSize:13,color:COLORS.ink,fontWeight:"700"},chapterNote:{fontSize:11,color:COLORS.muted,marginTop:3},minutes:{fontSize:10,color:COLORS.saffron,marginTop:5},listen:{marginTop:15,backgroundColor:COLORS.saffron,borderRadius:30,padding:15,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:9},listenText:{fontSize:13,color:"#fff",fontWeight:"700"},small:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:13},title:{fontSize:22,color:COLORS.ink},link:{color:COLORS.saffron,marginTop:15}});
