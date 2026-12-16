import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import { COLORS } from "../../src/theme";
import { temples } from "../../src/data/temples";
import { storiesByTemple, languageOptions, type StoryLanguageCode } from "../../src/data/storyContent";
import { TempleArtwork } from "../../src/components/TempleArtwork";
import { isStorySaved, removeSavedStory, saveStory } from "../../src/storage/savedStories";
import { getSavedTempleIds, setTempleSaved } from "../../src/saved";
import { useLocale } from "../../src/i18n";

export default function TempleDetailScreen() {
  const { language: interfaceLanguage, t } = useLocale();
  const params = useLocalSearchParams<{ id: string; chapter?: string }>();
  const temple = temples.find(item => item.id === params.id);
  const story = temple ? storiesByTemple[temple.id] : undefined;
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    typeof params.chapter === "string" ? params.chapter : null
  );
  const [language, setLanguage] = useState<StoryLanguageCode>("en");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isTempleSaved, setIsTempleSaved] = useState(false);
  const [savingTemple, setSavingTemple] = useState(false);

  useEffect(() => {
    if (typeof params.chapter === "string") setSelectedChapterId(params.chapter);
  }, [params.chapter]);

  useEffect(() => {
    const preferred = interfaceLanguage as StoryLanguageCode;
    if (selectedChapter?.body[preferred]) setLanguage(preferred);
  }, [interfaceLanguage, selectedChapter?.id]);

  useEffect(() => {
    if (!temple) return;
    let active = true;
    getSavedTempleIds().then(ids => { if (active) setIsTempleSaved(ids.includes(temple.id)); });
    return () => { active = false; };
  }, [temple?.id]);

  const selectedChapter = useMemo(
    () => story?.chapters.find(chapter => chapter.id === selectedChapterId),
    [story, selectedChapterId]
  );
  const chapterBody = selectedChapter?.body[language] ?? "";

  useEffect(() => {
    let active = true;
    if (selectedChapter) {
      const id = `${temple?.id}:${selectedChapter.id}:${language}`;
      void isStorySaved(id).then(value => { if (active) setIsSaved(value); });
    } else {
      setIsSaved(false);
    }
    return () => { active = false; };
  }, [temple?.id, selectedChapter, language]);

  useEffect(() => () => { void Speech.stop(); }, []);

  if (!temple) {
    return <View style={s.notFound}><Text style={s.notFoundTitle}>Story not found</Text><Pressable onPress={() => router.back()}><Text style={s.link}>Go back</Text></Pressable></View>;
  }
  const activeTemple = temple;

  function stopSpeech() {
    void Speech.stop();
    setIsSpeaking(false);
  }

  function chooseLanguage(code: StoryLanguageCode) {
    if (!selectedChapter?.body[code]) {
      Alert.alert(
        "Translation in review",
        `${languageOptions.find(item => item.code === code)?.label ?? code} text for this chapter is still being translated and reviewed. Choose a language with available chapter text.`
      );
      return;
    }
    stopSpeech();
    setLanguage(code);
  }

  function readAloud() {
    if (!chapterBody) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    setIsSpeaking(true);
    Speech.speak(chapterBody, {
      language: language === "hi" ? "hi-IN" : "en-IN",
      rate: 0.92,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => {
        setIsSpeaking(false);
        Alert.alert("Read aloud unavailable", "Your device may not have a voice installed for this language. You can still read the saved text.");
      },
    });
  }

  async function toggleTempleSaved() {
    if (!temple || savingTemple) return;
    setSavingTemple(true);
    try {
      const next = await setTempleSaved(temple.id, !isTempleSaved);
      setIsTempleSaved(next.includes(temple.id));
    } catch {
      Alert.alert(t("saved"), t("saveFailed"));
    } finally {
      setSavingTemple(false);
    }
  }

  async function toggleSaved() {
    if (!selectedChapter || !chapterBody) return;
    const id = `${activeTemple.id}:${selectedChapter.id}:${language}`;
    setSaving(true);
    try {
      if (isSaved) {
        await removeSavedStory(id);
        setIsSaved(false);
      } else {
        await saveStory({
          id,
          templeId: activeTemple.id,
          templeName: activeTemple.name,
          chapterId: selectedChapter.id,
          chapterTitle: selectedChapter.titleByLanguage?.[language] ?? selectedChapter.title,
          language,
          body: chapterBody,
          savedAt: new Date().toISOString(),
        });
        setIsSaved(true);
      }
    } catch {
      Alert.alert("Could not save this chapter", "Check available device storage and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function openSource(url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert("Could not open source", "Please try opening this source in your browser.");
    }
  }

  if (selectedChapter && story) {
    return (
      <ScrollView style={s.screen} contentContainerStyle={s.readerContent}>
        <View style={s.readerTop}>
          <Pressable onPress={() => { stopSpeech(); setSelectedChapterId(null); }} style={s.backButton}>
            <Ionicons name="arrow-back" size={19} color={COLORS.ink}/>
          </Pressable>
          <Text style={s.readerTemple} numberOfLines={1}>{temple.name}</Text>
          <View style={{width:40}}/>
        </View>

        <View style={s.previewBanner}>
          <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.green}/>
          <View style={{flex:1}}>
            <Text style={s.previewTitle}>Research preview · Subject review pending</Text>
            <Text style={s.previewText}>Source-linked draft content. It is not yet approved for final publication.</Text>
          </View>
        </View>

        <Text style={s.chapterKicker}>CHAPTER {story.chapters.findIndex(item => item.id === selectedChapter.id) + 1} OF {story.chapters.length}</Text>
        <Text style={s.readerTitle}>{selectedChapter.titleByLanguage?.[language] ?? selectedChapter.title}</Text>
        <Text style={s.readerSummary}>{selectedChapter.summaryByLanguage?.[language] ?? selectedChapter.summary}</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.languages}>
          {languageOptions.map(option => {
            const available = Boolean(selectedChapter.body[option.code]);
            return (
              <Pressable key={option.code} onPress={() => chooseLanguage(option.code)} style={[s.languageChip, language === option.code && s.languageChipActive, !available && s.languageChipPending]}>
                <Text style={[s.languageText, language === option.code && s.languageTextActive]}>{option.nativeLabel}</Text>
                {!available ? <View style={s.pendingDot}/> : null}
              </Pressable>
            );
          })}
        </ScrollView>
        <Text style={s.languageNote}>All listed Indian languages are part of the content plan. Only reviewed chapter text is enabled; pending translations are not silently substituted.</Text>

        <Text style={s.readerBody}>{chapterBody}</Text>

        <View style={s.claimsBlock}>
          <Text style={s.sourcesTitle}>How to understand the claims</Text>
          {selectedChapter.claimIds.map(claimId => {
            const claim = story.claims.find(item => item.id === claimId);
            if (!claim) return null;
            const label = claim.evidenceType === "religious_tradition"
              ? "Religious tradition"
              : claim.evidenceType === "documented_public_record"
                ? "Documented public record"
                : "Official description";
            return (
              <View key={claim.id} style={s.claimRow}>
                <Text style={s.claimLabel}>{label}</Text>
                <Text style={s.claimText}>{claim.statement}</Text>
              </View>
            );
          })}
        </View>

        <View style={s.actions}>
          <Pressable style={s.primaryAction} onPress={readAloud}>
            <Ionicons name={isSpeaking ? "pause" : "volume-high-outline"} size={17} color="#FFFFFF"/>
            <Text style={s.primaryActionText}>{isSpeaking ? "Stop read aloud" : "Read aloud · device voice"}</Text>
          </Pressable>
          <Pressable style={s.secondaryAction} onPress={toggleSaved} disabled={saving}>
            {saving ? <ActivityIndicator color={COLORS.ink}/> : <Ionicons name={isSaved ? "bookmark" : "bookmark-outline"} size={17} color={COLORS.ink}/>}
            <Text style={s.secondaryActionText}>{isSaved ? "Remove saved text" : "Save text offline"}</Text>
          </Pressable>
        </View>
        <Text style={s.audioNote}>Audio is started only when you press the button. This uses your device's text-to-speech voice; it is not a recorded narration. Saving stores the chapter text on this device.</Text>

        <View style={s.sourcesBlock}>
          <Text style={s.sourcesTitle}>Sources used in this chapter</Text>
          {selectedChapter.sourceIds.map(sourceId => {
            const source = story.sources.find(item => item.id === sourceId);
            if (!source) return null;
            return (
              <Pressable key={source.id} onPress={() => void openSource(source.url)} style={s.sourceRow}>
                <View style={{flex:1}}>
                  <Text style={s.sourceName}>{source.title}</Text>
                  <Text style={s.sourceOrg}>{source.organization}</Text>
                </View>
                <Ionicons name="open-outline" size={15} color={COLORS.saffron}/>
              </Pressable>
            );
          })}
        </View>
        <Text style={s.endNote}>If a claim appears incomplete or incorrect, report it before relying on it. Every chapter must pass subject, cultural and language review before publication.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={{paddingBottom:35}}>
      <View style={s.cover}>
        <TempleArtwork image={temple.image} style={StyleSheet.absoluteFillObject} iconSize={48}/>
        <View style={s.shade}/>
        <Pressable onPress={() => router.back()} style={s.back}><Ionicons name="arrow-back" size={21} color="#fff"/></Pressable>
        <View style={s.coverText}>
          <Text style={s.kicker}>{temple.category.toUpperCase()}</Text>
          <Text style={s.coverTitle}>{temple.name}</Text>
          <Text style={s.location}><Ionicons name="location-outline" size={13}/> {temple.place}</Text>
        </View>
      </View>

      <View style={s.body}>
        <Text style={s.tagline}>{temple.tagline}</Text>
        <Pressable accessibilityRole="button" accessibilityState={{selected:isTempleSaved,disabled:savingTemple}} disabled={savingTemple} onPress={toggleTempleSaved} style={s.templeSaveButton}>
          {savingTemple?<ActivityIndicator color={COLORS.ink}/>:<Ionicons name={isTempleSaved?"bookmark":"bookmark-outline"} size={17} color={COLORS.ink}/>}
          <Text style={s.templeSaveText}>{isTempleSaved?t("removeSavedStory"):t("saveStory")}</Text>
        </Pressable>
        <Text style={s.paragraph}>Explore this temple's story before your visit, continue afterwards, and follow the site's rules about phone use. Location permission is not required to search or read.</Text>

        {story ? (
          <>
            <View style={s.notice}>
              <Ionicons name="information-circle-outline" size={19} color={COLORS.green}/>
              <View style={{flex:1}}>
                <Text style={s.noticeTitle}>Research preview</Text>
                <Text style={s.noticeText}>{story.editorialNote}</Text>
              </View>
            </View>
            <View style={s.row}>
              <Text style={s.section}>The story, chapter by chapter</Text>
              <Text style={s.count}>{story.chapters.length} chapters</Text>
            </View>
            {story.chapters.map((chapter,index)=>(
              <Pressable key={chapter.id} style={s.chapter} onPress={()=>setSelectedChapterId(chapter.id)}>
                <View style={s.number}><Text style={s.numberText}>{String(index+1).padStart(2,"0")}</Text></View>
                <View style={{flex:1}}>
                  <Text style={s.chapterTitle}>{chapter.title}</Text>
                  <Text style={s.chapterNote}>{chapter.summary}</Text>
                  <Text style={s.minutes}>{chapter.minutes} min · {chapter.sourceIds.length} sources · review pending</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.muted}/>
              </Pressable>
            ))}
            <Text style={s.small}>Select a chapter to read, hear it in your device voice, inspect sources or save the text for offline use.</Text>
          </>
        ) : (
          <View style={s.notice}>
            <Ionicons name="book-outline" size={19} color={COLORS.green}/>
            <View style={{flex:1}}>
              <Text style={s.noticeTitle}>Story research in progress</Text>
              <Text style={s.noticeText}>No unreviewed chapter is presented as a finished story. The editorial team must verify sources, traditions, language and site rules before publication.</Text>
            </View>
          </View>
        )}

        {temple.relatedPlaces?.length ? (
          <>
            <View style={s.row}><Text style={s.section}>Related sacred places</Text><Text style={s.count}>Hampi story context</Text></View>
            {temple.relatedPlaces.map(place => (
              <Pressable key={place.id} style={s.relatedCard} onPress={() => {
                const relatedTemple = temples.find(item => item.id === place.id);
                if (relatedTemple) router.push(`/temple/${relatedTemple.id}`);
                else Alert.alert("Story in research", place.context);
              }}>
                <View style={s.relatedIcon}><Ionicons name="location-outline" size={18} color={COLORS.saffron}/></View>
                <View style={{flex:1}}>
                  <Text style={s.relatedName}>{place.name}</Text>
                  <Text style={s.relatedPlace}>{place.place}</Text>
                  <Text style={s.relatedContext}>{place.context}</Text>
                  <Text style={s.minutes}>Research and review in progress</Text>
                </View>
                <Ionicons name="chevron-forward" size={17} color={COLORS.muted}/>
              </Pressable>
            ))}
          </>
        ) : null}

        <View style={s.ruleNotice}>
          <Ionicons name="phone-portrait-outline" size={18} color={COLORS.saffron}/>
          <Text style={s.ruleText}>Some temples restrict mobile phone use. Prepare or save stories before your visit, and use your device on site only where permitted. Audio never starts automatically.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:COLORS.paper},
  notFound:{flex:1,backgroundColor:COLORS.paper,alignItems:"center",justifyContent:"center"},
  notFoundTitle:{fontSize:22,color:COLORS.ink,fontWeight:"700"},
  link:{color:COLORS.saffron,marginTop:15},
  cover:{height:300,justifyContent:"flex-end",overflow:"hidden"},
  shade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,17,13,0.34)"},
  back:{position:"absolute",top:52,left:20,width:42,height:42,borderRadius:21,backgroundColor:"rgba(0,0,0,0.25)",alignItems:"center",justifyContent:"center"},
  coverText:{padding:22},
  kicker:{fontSize:10,letterSpacing:2,color:"#F4D9BA",fontWeight:"700"},
  coverTitle:{fontSize:29,lineHeight:35,color:"#fff",fontWeight:"700",marginTop:8},
  location:{fontSize:12,color:"#fff",marginTop:7},
  body:{padding:20},
  tagline:{fontSize:21,lineHeight:28,fontWeight:"700",color:COLORS.ink},
  templeSaveButton:{alignSelf:"flex-start",flexDirection:"row",alignItems:"center",gap:8,paddingHorizontal:14,paddingVertical:10,borderRadius:22,borderWidth:1,borderColor:COLORS.line,backgroundColor:COLORS.card,marginTop:12},templeSaveText:{fontSize:12,fontWeight:"700",color:COLORS.ink},
  paragraph:{fontSize:13,lineHeight:21,color:COLORS.muted,marginTop:12},
  notice:{flexDirection:"row",gap:9,padding:14,backgroundColor:"#EEF1E9",borderRadius:13,marginTop:17},
  noticeTitle:{fontSize:12,fontWeight:"800",color:"#53634A",marginBottom:4},
  noticeText:{flex:1,fontSize:11,lineHeight:17,color:"#53634A"},
  row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:27,marginBottom:12},
  section:{fontSize:18,fontWeight:"700",color:COLORS.ink},
  count:{fontSize:10,color:COLORS.muted},
  chapter:{backgroundColor:COLORS.card,borderRadius:15,borderWidth:1,borderColor:COLORS.line,padding:13,flexDirection:"row",alignItems:"center",gap:12,marginBottom:9},
  number:{width:39,height:39,borderRadius:12,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},
  numberText:{fontSize:12,color:COLORS.saffron,fontWeight:"700"},
  chapterTitle:{fontSize:13,color:COLORS.ink,fontWeight:"700"},
  chapterNote:{fontSize:11,color:COLORS.muted,marginTop:3,lineHeight:16},
  minutes:{fontSize:9,color:COLORS.saffron,marginTop:5,fontWeight:"600"},
  small:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:13},
  relatedCard:{backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,borderRadius:15,padding:13,flexDirection:"row",alignItems:"center",gap:11,marginBottom:9},
  relatedIcon:{width:36,height:36,borderRadius:18,backgroundColor:COLORS.saffronLight,alignItems:"center",justifyContent:"center"},
  relatedName:{fontSize:13,fontWeight:"700",color:COLORS.ink},
  relatedPlace:{fontSize:10,color:COLORS.muted,marginTop:3},
  relatedContext:{fontSize:11,lineHeight:16,color:COLORS.muted,marginTop:5},
  ruleNotice:{marginTop:18,padding:14,backgroundColor:COLORS.saffronLight,borderRadius:13,flexDirection:"row",gap:10},
  ruleText:{flex:1,fontSize:11,lineHeight:17,color:COLORS.ink},
  readerContent:{padding:20,paddingTop:52,paddingBottom:40},
  readerTop:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginBottom:19},
  backButton:{width:40,height:40,borderRadius:20,backgroundColor:COLORS.card,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:COLORS.line},
  readerTemple:{flex:1,textAlign:"center",fontSize:11,color:COLORS.muted,fontWeight:"700",marginHorizontal:8},
  previewBanner:{flexDirection:"row",gap:9,padding:13,backgroundColor:"#EEF1E9",borderRadius:13},
  previewTitle:{fontSize:11,fontWeight:"800",color:"#53634A"},
  previewText:{fontSize:10,lineHeight:15,color:"#53634A",marginTop:3},
  chapterKicker:{fontSize:9,letterSpacing:1.6,color:COLORS.saffron,fontWeight:"800",marginTop:25},
  readerTitle:{fontSize:27,lineHeight:33,fontWeight:"700",color:COLORS.ink,marginTop:8},
  readerSummary:{fontSize:13,lineHeight:19,color:COLORS.muted,marginTop:7},
  languages:{gap:7,paddingVertical:17,paddingRight:15},
  languageChip:{paddingHorizontal:12,paddingVertical:9,borderRadius:18,backgroundColor:COLORS.card,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",gap:5},
  languageChipActive:{backgroundColor:COLORS.ink,borderColor:COLORS.ink},
  languageChipPending:{opacity:0.55},
  languageText:{fontSize:11,color:COLORS.muted,fontWeight:"600"},
  languageTextActive:{color:"#FFFFFF"},
  pendingDot:{width:5,height:5,borderRadius:3,backgroundColor:COLORS.saffron},
  languageNote:{fontSize:10,lineHeight:15,color:COLORS.muted,marginTop:-7},
  readerBody:{fontSize:16,lineHeight:28,color:COLORS.ink,marginTop:20},
  claimsBlock:{marginTop:22,padding:14,backgroundColor:COLORS.card,borderRadius:15,borderWidth:1,borderColor:COLORS.line},
  claimRow:{paddingVertical:10,borderTopWidth:1,borderTopColor:COLORS.line},
  claimLabel:{fontSize:9,letterSpacing:0.8,textTransform:"uppercase",fontWeight:"800",color:COLORS.saffron},
  claimText:{fontSize:11,lineHeight:17,color:COLORS.ink,marginTop:4},
  actions:{gap:9,marginTop:22},
  primaryAction:{backgroundColor:COLORS.saffron,borderRadius:26,paddingVertical:14,paddingHorizontal:16,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:9},
  primaryActionText:{fontSize:12,color:"#FFFFFF",fontWeight:"800"},
  secondaryAction:{backgroundColor:COLORS.card,borderRadius:26,paddingVertical:13,paddingHorizontal:16,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:9,borderWidth:1,borderColor:COLORS.line},
  secondaryActionText:{fontSize:12,color:COLORS.ink,fontWeight:"700"},
  audioNote:{fontSize:10,lineHeight:16,color:COLORS.muted,textAlign:"center",marginTop:10},
  sourcesBlock:{marginTop:25,padding:15,backgroundColor:COLORS.card,borderRadius:15,borderWidth:1,borderColor:COLORS.line},
  sourcesTitle:{fontSize:13,fontWeight:"800",color:COLORS.ink,marginBottom:7},
  sourceRow:{flexDirection:"row",alignItems:"center",gap:10,paddingVertical:9,borderTopWidth:1,borderTopColor:COLORS.line},
  sourceName:{fontSize:11,fontWeight:"700",color:COLORS.ink},
  sourceOrg:{fontSize:10,color:COLORS.muted,marginTop:3},
  endNote:{fontSize:10,lineHeight:16,color:COLORS.muted,marginTop:16,textAlign:"center"},
});
