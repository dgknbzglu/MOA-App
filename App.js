import React,{useEffect,useState} from 'react';
import {View,Pressable,StyleSheet,StatusBar,BackHandler,Platform} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {ThemeProvider,useTheme} from './src/theme/tokens';
import {TABS,TITLES} from './src/navigation/routes';
import {Photo,Txt,Icon} from './src/components/ui';
import {clubLogo} from './src/data/images';
import {Home} from './src/screens/Home';
import {Matches,MatchDetail} from './src/screens/Matches';
import {Team,PlayerDetail,Statistics} from './src/screens/Team';
import {League} from './src/screens/League';
import {More,NewsScreen,Article,Gallery,Album,Settings,Admin,AdminSection,About} from './src/screens/More';
const pages={home:Home,matches:Matches,team:Team,league:League,more:More,match:MatchDetail,player:PlayerDetail,stats:Statistics,news:NewsScreen,article:Article,gallery:Gallery,album:Album,settings:Settings,admin:Admin,adminSection:AdminSection,about:About};

function Main(){
  const {c,dark}=useTheme();
  const [tabId,setTabId]=useState('home');const [stacks,setStacks]=useState({home:[{id:'home',params:{}}]});
  const stack=stacks[tabId]||[{id:tabId,params:{}}];
  const [splash,setSplash]=useState(true);
  useEffect(()=>{const t=setTimeout(()=>setSplash(false),950);return()=>clearTimeout(t);},[]);
  const route=stack[stack.length-1];
  const back=()=>setStacks(old=>({...old,[tabId]:old[tabId]?.length>1?old[tabId].slice(0,-1):old[tabId]}));
  const tab=id=>{setTabId(id);setStacks(old=>old[id]?old:{...old,[id]:[{id,params:{}}]});};
  const go=(id,params={})=>{if(!pages[id])return;setStacks(old=>{const current=old[tabId]||[{id:tabId,params:{}}];const last=current[current.length-1];return last.id===id&&JSON.stringify(last.params)===JSON.stringify(params)?old:{...old,[tabId]:[...current,{id,params}]};});};
  useEffect(()=>{if(Platform.OS!=='android')return;const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(stack.length>1){back();return true;}if(tabId!=='home'){tab('home');return true;}return false;});return()=>sub.remove();},[stack.length,tabId]);
  if(splash)return <SafeAreaView style={{flex:1,backgroundColor:c.heroDeep,justifyContent:'center',alignItems:'center',gap:17}}><StatusBar barStyle="light-content" backgroundColor={c.heroDeep}/><Photo source={clubLogo} style={{width:112,height:136}} contentFit="contain"/><Txt size={24} weight="900" color="#FFFFFF" style={{letterSpacing:2}}>MOHICANS</Txt><Txt size={11} weight="600" color="#BBD3F4" style={{letterSpacing:3}}>OF ANATOLIA</Txt></SafeAreaView>;
  const inHome=route.id==='home';
  return <SafeAreaView edges={['top','bottom','left','right']} style={{flex:1,backgroundColor:c.surface}}>
    <StatusBar barStyle={dark?'light-content':'dark-content'} backgroundColor={c.surface}/>
    <View style={[styles.header,{backgroundColor:c.surface,borderColor:c.line}]}>
      {stack.length>1?<Pressable accessibilityLabel="Geri" accessibilityRole="button" onPress={back} style={[styles.headerIcon,{backgroundColor:c.surface2}]}><Icon name="chevron-back" color={c.text} size={23}/></Pressable>:<Photo source={clubLogo} contentFit="contain" style={{width:38,height:44}}/>}
      <View style={{flex:1}}><Txt size={inHome?18:19} weight="900" lines={1} style={{letterSpacing:inHome ? 0.6:0}}>{TITLES[route.id]}</Txt>{inHome&&<Txt color={c.muted} size={9} weight="700" style={{letterSpacing:2}}>OF ANATOLIA</Txt>}</View>
      <Pressable accessibilityRole="button" accessibilityLabel="Görünüm ayarları" style={[styles.headerIcon,{backgroundColor:c.surface2}]} onPress={()=>go('settings')}><Icon name={dark?'moon-outline':'sunny-outline'} color={c.accent} size={20}/></Pressable>
    </View>
    <View style={{flex:1,alignItems:'center',backgroundColor:c.bg}}><View style={{flex:1,width:'100%',maxWidth:660}}>{Object.entries(stacks).map(([owner,routes])=>routes.map((entry,index)=>{const Page=pages[entry.id]||Home;const visible=owner===tabId&&index===routes.length-1;return <View key={owner+'-'+index+'-'+entry.id} style={{flex:1,display:visible?'flex':'none'}} accessibilityElementsHidden={!visible} importantForAccessibility={visible?'auto':'no-hide-descendants'}><Page route={entry} go={go} tab={tab} back={back}/></View>;}))}</View></View>
    <View style={[styles.bar,{backgroundColor:c.surface,borderColor:c.line}]}>{TABS.map(t=>{const active=tabId===t.id;return <Pressable accessibilityRole="tab" accessibilityState={{selected:active}} key={t.id} onPress={()=>tab(t.id)} style={styles.tab}><View style={[styles.tabIcon,{backgroundColor:active?c.subtle:'transparent'}]}><Icon name={active?t.active:t.icon} size={21} color={active?c.accent:c.muted}/></View><Txt center color={active?c.accent:c.muted} weight={active?'800':'500'} size={10} lines={1}>{t.label}</Txt></Pressable>;})}</View>
  </SafeAreaView>;
}
export default function App(){return <SafeAreaProvider><ThemeProvider><Main/></ThemeProvider></SafeAreaProvider>;}
const styles=StyleSheet.create({header:{minHeight:65,paddingHorizontal:16,paddingVertical:8,borderBottomWidth:1,alignItems:'center',flexDirection:'row',gap:12},headerIcon:{width:39,height:39,borderRadius:12,alignItems:'center',justifyContent:'center'},bar:{flexDirection:'row',alignItems:'center',paddingTop:7,paddingBottom:5,borderTopWidth:1},tab:{flex:1,alignItems:'center',gap:2,minHeight:48,justifyContent:'center'},tabIcon:{height:28,width:46,borderRadius:10,alignItems:'center',justifyContent:'center'}});
