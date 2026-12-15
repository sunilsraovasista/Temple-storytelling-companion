import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { COLORS } from "../../src/theme";
import { getSavedStories, removeSavedStory, type SavedStory } from "../../src/storage/savedStories";

export default function SavedScreen() {
  const [stories, setStories] = useState<SavedStory[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const saved = await getSavedStories();
    setStories(saved);
    setLoading(false);
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  async function remove(id: string) {
    try {
      await removeSavedStory(id);
      setStories(current => current.filter(item => item.id !== id));
    } catch {
      Alert.alert("Could not remove story", "Please try again.");
    }
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Text style={s.kicker}>YOUR PERSONAL LIBRARY</Text>
      <Text style={s.title}>Saved stories</Text>
      <Text style={s.sub}>Keep reviewed or preview chapters on this device for offline reading.</Text>

      {loading ? <ActivityIndicator color={COLORS.saffron} style={{marginTop:35}}/> : null}

      {!loading && stories.length === 0 ? (
        <View style={s.empty}>
          <View style={s.icon}><Ionicons name="bookmark-outline" size={28} color={COLORS.saffron}/></View>
          <Text style={s.emptyTitle}>Your library is waiting</Text>
          <Text style={s.emptySub}>Open a temple story and save a chapter. It will appear here for offline reading.</Text>
          <Pressable style={s.explore} onPress={() => router.push("/(tabs)/explore")}>
            <Text style={s.exploreText}>Explore temple stories</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF"/>
          </Pressable>
        </View>
      ) : null}

      {!loading ? stories.map(story => (
        <View key={story.id} style={s.card}>
          <Pressable style={{flex:1}} onPress={() => router.push({pathname:"/temple/[id]",params:{id:story.templeId,chapter:story.chapterId}})}>
            <Text style={s.temple}>{story.templeName}</Text>
            <Text style={s.chapter}>{story.chapterTitle}</Text>
            <Text style={s.meta}>{story.language.toUpperCase()} · Saved {new Date(story.savedAt).toLocaleDateString()}</Text>
            <Text style={s.open}>Open chapter <Ionicons name="arrow-forward" size={12}/></Text>
          </Pressable>
          <Pressable onPress={() => remove(story.id)} hitSlop={10} style={s.remove}>
            <Ionicons name="trash-outline" size={17} color={COLORS.muted}/>
          </Pressable>
        </View>
      )) : null}
    </ScrollView>
  );
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:20,paddingTop:28,paddingBottom:40},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:29,fontWeight:"700",color:COLORS.ink,marginTop:7},
  sub:{fontSize:13,lineHeight:20,color:COLORS.muted,marginTop:8,marginBottom:20},
  empty:{alignItems:"center",justifyContent:"center",padding:25,backgroundColor:COLORS.card,borderRadius:20,marginTop:20,borderWidth:1,borderColor:COLORS.line},
  icon:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},
  emptyTitle:{fontSize:18,fontWeight:"700",color:COLORS.ink,marginTop:17},
  emptySub:{fontSize:12,lineHeight:18,color:COLORS.muted,textAlign:"center",marginTop:8},
  explore:{marginTop:17,backgroundColor:COLORS.ink,borderRadius:25,paddingHorizontal:16,paddingVertical:12,flexDirection:"row",alignItems:"center",gap:10},
  exploreText:{fontSize:12,color:"#FFFFFF",fontWeight:"700"},
  card:{backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:17,padding:15,marginTop:10,flexDirection:"row",alignItems:"center",gap:12},
  temple:{fontSize:10,color:COLORS.muted},
  chapter:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:4},
  meta:{fontSize:10,color:COLORS.muted,marginTop:6},
  open:{fontSize:11,color:COLORS.saffron,fontWeight:"700",marginTop:9},
  remove:{padding:8},
});
