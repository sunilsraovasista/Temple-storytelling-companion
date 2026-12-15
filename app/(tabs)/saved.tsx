import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from "react-native";
import { useFocusEffect, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/theme";
import { useLocale } from "../../src/i18n";
import { getSavedTempleIds, setTempleSaved } from "../../src/saved";
import { temples } from "../../src/data/temples";

export default function SavedScreen() {
  const { t } = useLocale();
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [error, setError] = useState("");

  useFocusEffect(useCallback(() => {
    let active = true;
    getSavedTempleIds().then(ids => { if (active) setSavedIds(ids); });
    return () => { active = false; };
  }, []));

  const savedTemples = temples.filter(temple => savedIds.includes(temple.id));

  const removeSaved = async (id: string) => {
    setError("");
    try {
      const next = await setTempleSaved(id, false);
      setSavedIds(next);
    } catch {
      setError(t("saveFailed"));
    }
  };

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <Text style={s.kicker}>{t("saved")}</Text>
      <Text style={s.title}>{t("saved")}</Text>
      {savedTemples.length === 0 ? (
        <View style={s.empty}>
          <View style={s.icon}><Ionicons name="bookmark-outline" size={28} color={COLORS.saffron}/></View>
          <Text style={s.emptyTitle}>{t("saved")}</Text>
          <Text style={s.sub}>{t("savedHint")}</Text>
        </View>
      ) : (
        <View style={s.list}>
          {savedTemples.map(temple => (
            <View key={temple.id} style={s.card}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${temple.name}, ${temple.place}`}
                onPress={() => router.push(`/temple/${temple.id}`)}
                style={s.openCard}
              >
                <Image source={{uri:temple.image}} style={s.image}/>
                <View style={s.copy}>
                  <Text style={s.place}>{temple.place}</Text>
                  <Text style={s.name}>{temple.name}</Text>
                  <Text style={s.desc}>{temple.tagline}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.muted}/>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("removeSavedStory")}
                onPress={() => removeSaved(temple.id)}
                style={s.remove}
              >
                <Ionicons name="bookmark" size={15} color={COLORS.saffron}/>
                <Text style={s.removeText}>{t("removeSavedStory")}</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
      {error ? <Text accessibilityRole="alert" style={s.error}>{error}</Text> : null}
      <Text style={s.footer}>{t("previewOnly")}</Text>
    </ScrollView>
  );
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  content:{padding:20,paddingTop:28,paddingBottom:35},
  kicker:{fontSize:10,letterSpacing:2,color:COLORS.saffron,fontWeight:"700"},
  title:{fontSize:27,fontWeight:"700",color:COLORS.ink,marginTop:7},
  empty:{alignItems:"center",justifyContent:"center",paddingHorizontal:14,paddingVertical:60},
  icon:{width:66,height:66,borderRadius:33,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},
  emptyTitle:{fontSize:18,fontWeight:"700",color:COLORS.ink,marginTop:18},
  sub:{fontSize:13,lineHeight:20,color:COLORS.muted,textAlign:"center",marginTop:9},
  list:{marginTop:20},
  card:{backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:16,padding:10,marginBottom:12},
  openCard:{flexDirection:"row",alignItems:"center",gap:12},
  image:{width:82,height:82,borderRadius:11,backgroundColor:COLORS.saffronLight},
  copy:{flex:1,minWidth:0},
  place:{fontSize:10,color:COLORS.muted},
  name:{fontSize:15,fontWeight:"700",color:COLORS.ink,marginTop:4},
  desc:{fontSize:11,lineHeight:16,color:COLORS.muted,marginTop:4},
  remove:{alignSelf:"flex-end",flexDirection:"row",alignItems:"center",gap:6,paddingHorizontal:10,paddingVertical:8,marginTop:6},
  removeText:{fontSize:11,color:COLORS.saffron,fontWeight:"700"},
  error:{fontSize:12,color:"#A43D2D",marginTop:12},
  footer:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:18}
});
