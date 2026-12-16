import React, { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { COLORS } from "../../src/theme";
import { getSavedStories, removeSavedStory, type SavedStory } from "../../src/storage/savedStories";
import { getSavedTempleIds, setTempleSaved } from "../../src/saved";
import { temples, type Temple } from "../../src/data/temples";
import { TempleArtwork } from "../../src/components/TempleArtwork";
import { useLocale } from "../../src/i18n";

export default function SavedScreen() {
  const { t } = useLocale();
  const [stories, setStories] = useState<SavedStory[]>([]);
  const [savedTemples, setSavedTemples] = useState<Temple[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [savedChapters, templeIds] = await Promise.all([getSavedStories(), getSavedTempleIds()]);
      setStories(savedChapters);
      setSavedTemples(temples.filter(temple=>templeIds.includes(temple.id)));
    } catch {
      Alert.alert(t("saved"), t("saveFailed"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  async function removeChapter(id: string) {
    try {
      await removeSavedStory(id);
      setStories(current => current.filter(item => item.id !== id));
    } catch {
      Alert.alert(t("saved"), t("saveFailed"));
    }
  }

  async function removeTemple(id: string) {
    try {
      await setTempleSaved(id,false);
      setSavedTemples(current=>current.filter(item=>item.id!==id));
    } catch {
      Alert.alert(t("saved"), t("saveFailed"));
    }
  }

  const empty = stories.length===0 && savedTemples.length===0;

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Text style={s.kicker}>{t("saved").toUpperCase()}</Text>
      <Text style={s.title}>{t("saved")}</Text>
      <Text style={s.sub}>{t("savedLibraryHint")}</Text>

      {loading ? <ActivityIndicator color={COLORS.saffron} style={{marginTop:35}}/> : null}

      {!loading && empty ? (
        <View style={s.empty}>
          <View style={s.icon}><Ionicons name="bookmark-outline" size={28} color={COLORS.saffron}/></View>
          <Text style={s.emptyTitle}>{t("emptySaved")}</Text>
          <Text style={s.emptySub}>{t("savedLibraryHint")}</Text>
          <Pressable style={s.explore} onPress={() => router.push("/(tabs)/explore")}>
            <Text style={s.exploreText}>{t("exploreAll")}</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF"/>
          </Pressable>
        </View>
      ) : null}

      {!loading && savedTemples.length>0 ? <>
        <Text style={s.section}>{t("savedTemples")}</Text>
        {savedTemples.map(temple=>(
          <View key={temple.id} style={s.card}>
            <Pressable style={s.templeOpen} onPress={()=>router.push(`/temple/${temple.id}`)}>
              <TempleArtwork image={temple.image} style={s.templeImage} iconSize={20}/>
              <View style={{flex:1,minWidth:0}}>
                <Text style={s.temple}>{temple.place}</Text>
                <Text style={s.chapter}>{temple.name}</Text>
                <Text style={s.meta}>{temple.category} · {temple.contentStatus.replaceAll("_"," ")}</Text>
                <Text style={s.open}>{t("openStory")} <Ionicons name="arrow-forward" size={12}/></Text>
              </View>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={t("removeSavedStory")} onPress={()=>removeTemple(temple.id)} hitSlop={10} style={s.remove}>
              <Ionicons name="trash-outline" size={17} color={COLORS.muted}/>
            </Pressable>
          </View>
        ))}
      </>:null}

      {!loading && stories.length>0 ? <>
        <Text style={s.section}>{t("savedChapters")}</Text>
        {stories.map(story => (
          <View key={story.id} style={s.card}>
            <Pressable style={{flex:1}} onPress={() => router.push({pathname:"/temple/[id]",params:{id:story.templeId,chapter:story.chapterId}})}>
              <Text style={s.temple}>{story.templeName}</Text>
              <Text style={s.chapter}>{story.chapterTitle}</Text>
              <Text style={s.meta}>{story.language.toUpperCase()} · Saved {new Date(story.savedAt).toLocaleDateString()}</Text>
              <Text style={s.open}>{t("openChapter")} <Ionicons name="arrow-forward" size={12}/></Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => removeChapter(story.id)} hitSlop={10} style={s.remove}>
              <Ionicons name="trash-outline" size={17} color={COLORS.muted}/>
            </Pressable>
          </View>
        ))}
      </>:null}
    </ScrollView>
  );
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:20,paddingTop:28,paddingBottom:40},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:29,fontWeight:"700",color:COLORS.ink,marginTop:7},
  sub:{fontSize:13,lineHeight:20,color:COLORS.muted,marginTop:8,marginBottom:20},
  section:{fontSize:17,fontWeight:"700",color:COLORS.ink,marginTop:20,marginBottom:8},
  empty:{alignItems:"center",justifyContent:"center",padding:25,backgroundColor:COLORS.card,borderRadius:20,marginTop:20,borderWidth:1,borderColor:COLORS.line},
  icon:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},
  emptyTitle:{fontSize:18,fontWeight:"700",color:COLORS.ink,marginTop:17},
  emptySub:{fontSize:12,lineHeight:18,color:COLORS.muted,textAlign:"center",marginTop:8},
  explore:{marginTop:17,backgroundColor:COLORS.ink,borderRadius:25,paddingHorizontal:16,paddingVertical:12,flexDirection:"row",alignItems:"center",gap:10},
  exploreText:{fontSize:12,color:"#FFFFFF",fontWeight:"700"},
  card:{backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:17,padding:12,marginTop:10,flexDirection:"row",alignItems:"center",gap:12},
  templeOpen:{flex:1,flexDirection:"row",alignItems:"center",gap:12},
  templeImage:{width:64,height:64,borderRadius:11,backgroundColor:COLORS.saffronLight},
  temple:{fontSize:10,color:COLORS.muted},
  chapter:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:4},
  meta:{fontSize:10,color:COLORS.muted,marginTop:6},
  open:{fontSize:11,color:COLORS.saffron,fontWeight:"700",marginTop:9},
  remove:{padding:8},
});
