import React from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";

const chapterContent: Record<string, { title: string; subtitle: string; purpose: string; questions: string[] }> = {
  history: {
    title: "A place through time",
    subtitle: "Origins and historical setting",
    purpose: "A reviewed history chapter will explain the temple's documented origins, important historical periods and the evidence behind each claim.",
    questions: ["What do dated inscriptions and archival records establish?", "Which changes to the site are documented, and when?", "Where do sources disagree or leave gaps?"]
  },
  significance: {
    title: "The sacred significance",
    subtitle: "Beliefs, traditions and meaning",
    purpose: "This chapter will explain the temple's religious significance with respectful attribution to relevant traditions and communities.",
    questions: ["Which beliefs and practices are associated with this place?", "How do devotees and recognised traditions explain its significance?", "Which interpretations should be attributed rather than stated as historical fact?"]
  },
  traditions: {
    title: "Stories carried through generations",
    subtitle: "Traditional accounts and local memory",
    purpose: "Traditional narratives will be presented as traditions, with their source or community context clearly identified—not silently converted into historical claims.",
    questions: ["Which traditional accounts are associated with the temple?", "Who preserves or narrates these accounts?", "Are there regional or community variations worth explaining?"]
  },
  architecture: {
    title: "Architecture and living heritage",
    subtitle: "What to notice and understand",
    purpose: "A reviewed architecture chapter will help visitors notice features of the site while distinguishing documented architectural history from interpretation.",
    questions: ["Which visible architectural elements can be reliably identified?", "What do authoritative sources say about their period and style?", "What site rules or access restrictions should visitors respect?"]
  }
};

export default function ChapterReaderScreen() {
  const { id, templeId } = useLocalSearchParams<{ id: string; templeId: string }>();
  const temple = temples.find(item => item.id === templeId);
  const chapter = chapterContent[id];
  if (!temple || !chapter) {
    return <View style={s.screen}><Text style={s.title}>Chapter unavailable</Text><Pressable onPress={() => router.back()} style={s.backText}><Text style={s.link}>Go back</Text></Pressable></View>;
  }
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to temple story" onPress={() => router.back()} style={s.back}>
        <Ionicons name="arrow-back" size={20} color={COLORS.ink} />
        <Text style={s.backLabel}>Temple story</Text>
      </Pressable>
      <Text style={s.kicker}>TEMPLE TALES · CHAPTER</Text>
      <Text style={s.title}>{chapter.title}</Text>
      <Text style={s.subtitle}>{chapter.subtitle}</Text>
      <View style={s.temple}><Ionicons name="location-outline" size={15} color={COLORS.saffron}/><Text style={s.templeName}>{temple.name} · {temple.place}</Text></View>
      <View style={s.status}><Ionicons name="time-outline" size={18} color={COLORS.saffron}/><View style={{flex:1}}><Text style={s.statusTitle}>Research and editorial review in progress</Text><Text style={s.statusBody}>This is a chapter structure preview, not published temple history or religious guidance.</Text></View></View>
      <Text style={s.section}>What this chapter will cover</Text>
      <Text style={s.body}>{chapter.purpose}</Text>
      <Text style={s.section}>Editorial questions to resolve</Text>
      {chapter.questions.map((question,index)=><View key={question} style={s.question}><Text style={s.number}>{String(index+1).padStart(2,"0")}</Text><Text style={s.questionText}>{question}</Text></View>)}
      <View style={s.trust}><Ionicons name="shield-checkmark-outline" size={19} color={COLORS.green}/><Text style={s.trustText}>Publication standard: cite sources, label traditional accounts, record reviewer approval, and correct content transparently. No chapter is marked complete until it passes review.</Text></View>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={s.button}><Text style={s.buttonText}>Return to {temple.name}</Text></Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:22,paddingTop:30,paddingBottom:48},
  back:{flexDirection:"row",alignItems:"center",gap:9,marginBottom:32},
  backLabel:{fontSize:13,fontWeight:"600",color:COLORS.ink},
  backText:{marginTop:12},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:29,lineHeight:36,fontWeight:"700",color:COLORS.ink,marginTop:9},
  subtitle:{fontSize:14,color:COLORS.muted,marginTop:7},
  temple:{flexDirection:"row",alignItems:"center",gap:6,marginTop:18},
  templeName:{fontSize:11,color:COLORS.muted},
  status:{flexDirection:"row",gap:11,padding:15,borderRadius:15,backgroundColor:COLORS.saffronLight,marginTop:24},
  statusTitle:{fontSize:12,fontWeight:"700",color:COLORS.ink},
  statusBody:{fontSize:11,lineHeight:17,color:COLORS.muted,marginTop:4},
  section:{fontSize:17,fontWeight:"700",color:COLORS.ink,marginTop:28,marginBottom:9},
  body:{fontSize:13,lineHeight:22,color:COLORS.muted},
  question:{flexDirection:"row",gap:12,paddingVertical:13,borderBottomWidth:1,borderBottomColor:COLORS.line},
  number:{fontSize:11,fontWeight:"700",color:COLORS.saffron,width:24,paddingTop:2},
  questionText:{flex:1,fontSize:12,lineHeight:19,color:COLORS.ink},
  trust:{flexDirection:"row",gap:10,padding:14,borderRadius:14,backgroundColor:"#EEF1E9",marginTop:24},
  trustText:{flex:1,fontSize:11,lineHeight:17,color:"#53634A"},
  button:{marginTop:25,backgroundColor:COLORS.saffron,borderRadius:28,padding:15,alignItems:"center"},
  buttonText:{fontSize:13,fontWeight:"700",color:"#fff"},
  link:{color:COLORS.saffron,fontSize:14}
});
