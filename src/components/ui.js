import React,{useState} from 'react';
import {Text,View,Pressable,StyleSheet,ScrollView,Modal,Linking,Alert} from 'react-native';
import {Image} from 'expo-image';
import {Ionicons} from '@expo/vector-icons';
import {useTheme,space,radii,type} from '../theme/tokens';
import {clubLogo,opponentLogo,imageMap} from '../data/images';
import {isClub,shortName,matchState,fmtDate,stat,form} from '../services/catalog';
export function Txt({children,size=type.body,weight='400',color,style,lines,center=false,...p}) {
  const {c}=useTheme();
  return <Text {...p} numberOfLines={lines} style={[{fontSize:size,fontWeight:weight,color:color||c.text,textAlign:center?'center':'left'},style]}>{children}</Text>;
}
export function Icon({name,size=21,color}) {const {c}=useTheme();return <Ionicons name={name} size={size} color={color||c.muted}/>;}
export function Card({children,style,onPress,accessibilityLabel}) {
  const {c}=useTheme();const base=[{backgroundColor:c.surface,borderColor:c.line,borderWidth:1,borderRadius:radii.lg,padding:space.lg},style];
  return onPress?<Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={({pressed})=>[base,{opacity:pressed ? 0.78:1}]}>{children}</Pressable>:<View style={base}>{children}</View>;
}
export function Section({title,action,onPress}) {
  const {c}=useTheme();
  return <View style={s.section}><Txt size={type.section} weight="800">{title}</Txt>{action&&<Pressable accessibilityRole="button" onPress={onPress} style={s.row}><Txt size={12} color={c.accent} weight="700">{action}</Txt><Icon name="chevron-forward" size={14} color={c.accent}/></Pressable>}</View>;
}
export function Screen({children,style}) {
  const {c}=useTheme();
  return <ScrollView style={{flex:1,backgroundColor:c.bg}} contentContainerStyle={[s.screen,style]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
}
export function Notice({title,body,icon='information-circle-outline'}) {const {c}=useTheme();return <View style={[s.notice,{backgroundColor:c.subtle,borderColor:c.line}]}><Icon name={icon} color={c.accent}/><View style={{flex:1,gap:3}}>{title&&<Txt size={13} weight="700">{title}</Txt>}<Txt color={c.muted} size={12} style={{lineHeight:18}}>{body}</Txt></View></View>;}
export function Empty({icon='folder-open-outline',title,body}) {const {c}=useTheme();return <Card style={{alignItems:'center',paddingVertical:30,gap:9}}><View style={[s.emptyIcon,{backgroundColor:c.subtle}]}><Icon name={icon} size={26} color={c.accent}/></View><Txt weight="800" size={16} center>{title}</Txt><Txt center color={c.muted} size={13} style={{lineHeight:20,maxWidth:290}}>{body}</Txt></Card>;}
export function Button({label,onPress,icon,secondary=false,disabled=false}) {const {c}=useTheme();return <Pressable disabled={disabled} accessibilityRole="button" accessibilityState={{disabled}} onPress={onPress} style={({pressed})=>[s.button,{backgroundColor:secondary?c.subtle:c.brand,opacity:disabled ? 0.5:pressed ? 0.8:1}]}>{icon&&<Icon name={icon} size={18} color={secondary?c.accent:c.white}/>}<Txt size={14} weight="700" color={secondary?c.accent:c.white}>{label}</Txt></Pressable>;}
export function Tabs({items,value,onChange,scroll=false}) {
  const {c}=useTheme();const chips=items.map(x=>{const item=typeof x==='string'?{id:x,label:x}:x;const chosen=item.id===value;return <Pressable key={item.id} accessibilityRole="button" accessibilityState={{selected:chosen}} onPress={()=>onChange(item.id)} style={[s.chip,{flex:scroll?undefined:1,backgroundColor:chosen?c.brand:c.surface,borderColor:chosen?c.brand:c.line}]}><Txt size={12} weight="700" color={chosen?c.white:c.muted} center lines={1}>{item.label}</Txt></Pressable>;});
  return scroll?<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{chips}</ScrollView>:<View style={{flexDirection:'row',gap:8}}>{chips}</View>;
}
export function SeasonPicker({items,value,onChange}) {
  const {c}=useTheme();const [open,setOpen]=useState(false);
  return <>
    <Pressable accessibilityRole="button" accessibilityLabel={'Sezon: '+value} onPress={()=>setOpen(true)} style={[s.row,{gap:10,borderRadius:12,borderWidth:1,borderColor:c.line,backgroundColor:c.surface,padding:13}]}>
      <Icon name="calendar-outline" color={c.accent}/><View style={{flex:1,gap:3}}><Txt color={c.muted} size={10} weight="700">SEZON</Txt><Txt size={14} weight="800">{value}</Txt></View><Icon name="chevron-down"/>
    </Pressable>
    <Modal visible={open} animationType="fade" transparent onRequestClose={()=>setOpen(false)}>
      <View style={{flex:1,justifyContent:'flex-end'}}>
        <Pressable accessibilityLabel="Seçimi kapat" onPress={()=>setOpen(false)} style={[StyleSheet.absoluteFillObject,{backgroundColor:'rgba(0,0,0,.45)'}]}/>
        <View style={{backgroundColor:c.surface,borderTopLeftRadius:22,borderTopRightRadius:22,padding:18,paddingBottom:35,maxHeight:'75%'}}>
          <View style={[s.row,{justifyContent:'space-between',marginBottom:9}]}><Txt weight="900" size={20}>Sezon seç</Txt><Pressable onPress={()=>setOpen(false)} accessibilityLabel="Kapat"><Icon name="close" color={c.text} size={25}/></Pressable></View>
          <ScrollView>{items.map(item=><Pressable key={item} accessibilityRole="button" accessibilityState={{selected:value===item}} onPress={()=>{onChange(item);setOpen(false);}} style={[s.row,{minHeight:45,padding:10,borderRadius:9,backgroundColor:value===item?c.subtle:'transparent',justifyContent:'space-between'}]}><Txt weight={value===item?'800':'500'} color={value===item?c.accent:c.text} style={{flex:1}}>{item}</Txt>{value===item&&<Icon name="checkmark" color={c.accent}/>}</Pressable>)}</ScrollView>
        </View>
      </View>
    </Modal>
  </>;
}
export function Crest({name,url,size=40}){
  const [failed,setFailed]=useState(false);
  return <Image source={isClub(name)?clubLogo:(url&&!failed?{uri:url}:opponentLogo)} onError={()=>setFailed(true)} placeholder={opponentLogo} contentFit="contain" style={{width:size,height:size}} cachePolicy="memory-disk"/>;
}
export function Photo({source,style,contentFit='cover'}){return <Image source={source} contentFit={contentFit} style={style} cachePolicy="memory-disk" transition={120}/>;}
export function PlayerPhoto({player,style}) {return <Photo source={imageMap[player.image]||imageMap['mohi.png']||clubLogo} style={style} contentFit="cover"/>;}
export function MatchRow({m,onPress}) {
  const {c}=useTheme();const state=matchState(m);const played=state==='played';const result=form(m);
  return <Card onPress={onPress} style={{padding:12,gap:10}} accessibilityLabel={m.home+' - '+m.away}>
    <View style={[s.row,{justifyContent:'space-between'}]}><Txt size={11} color={c.muted} lines={1}>{fmtDate(m.date)}{m.week?' · '+m.week+'. Hafta':''}</Txt><Txt size={11} weight="700" color={played?c.muted:state==='review'?c.warning:c.accent}>{played?'MS':state==='review'?'Teyit gerekli':'Planlandı'}</Txt></View>
    <View style={[s.row,{gap:10}]}><View style={{flex:1,gap:10}}>{[[m.home,m.homeLogo],[m.away,m.awayLogo]].map(([name,logo],i)=><View key={i} style={[s.row,{gap:10}]}><Crest name={name} url={logo} size={27}/><Txt weight={isClub(name)?'800':'600'} size={13} lines={1} style={{flex:1}}>{shortName(name)}</Txt></View>)}</View><View style={{alignItems:'center',minWidth:28,gap:11}}><Txt size={17} weight="800">{played?stat(m.homeScore):'–'}</Txt><Txt size={17} weight="800">{played?stat(m.awayScore):'–'}</Txt></View>{result&&<View style={{height:36,width:4,borderRadius:3,backgroundColor:result==='G'?c.good:result==='M'?c.bad:c.warning}}/>}<Icon name="chevron-forward" size={15}/></View>
  </Card>;
}
export function MatchHero({m,onPress}) {
  const {c}=useTheme();const played=matchState(m)==='played';
  return <Pressable onPress={onPress} accessibilityRole="button" style={({pressed})=>[{backgroundColor:c.hero,padding:18,borderRadius:18,gap:16,opacity:pressed ? 0.85:1,borderWidth:1,borderColor:'#25476E'}]}>
    <View style={[s.row,{justifyContent:'space-between'}]}><Txt size={11} weight="800" color="#BFD6F6">{played?'SON MAÇ':matchState(m)==='upcoming'?'SIRADAKİ MAÇ':'MAÇ KAYDI'}</Txt><Txt color="#BFD6F6" size={11}>{m.week?m.week+'. Hafta':m.season}</Txt></View>
    <View style={[s.row,{justifyContent:'space-between',gap:8}]}>
      {[[m.home,m.homeLogo],[m.away,m.awayLogo]].map(([n,u],idx)=><React.Fragment key={idx}>{idx===1&&<View style={{alignItems:'center',minWidth:77}}><Txt color="#FFFFFF" size={32} weight="900" center>{played?stat(m.homeScore)+' : '+stat(m.awayScore):'VS'}</Txt><Txt color="#A8C1E0" size={11}>{played?'MAÇ SONUCU':'PLANLANDI'}</Txt></View>}<View style={{flex:1,alignItems:'center',gap:9}}><Crest name={n} url={u} size={64}/><Txt center color="#FFFFFF" size={12} weight="800" lines={2}>{shortName(n)}</Txt></View></React.Fragment>)}
    </View>
    <View style={{borderTopWidth:1,borderColor:'#2C4A6E',paddingTop:13,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Txt color="#BFD6F6" size={12}>{fmtDate(m.date,true)}</Txt><View style={s.row}><Txt color="#FFFFFF" size={12} weight="700">Maç Merkezi</Txt><Icon name="arrow-forward" size={14} color="#FFFFFF"/></View></View>
  </Pressable>;
}
export function ListRow({icon,title,subtitle,onPress,right}) {const {c}=useTheme();return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[s.listRow,{borderBottomColor:c.line,opacity:pressed ? 0.65:1}]}><View style={[s.listIcon,{backgroundColor:c.subtle}]}><Icon name={icon} size={20} color={c.accent}/></View><View style={{flex:1,gap:4}}><Txt weight="700" size={14}>{title}</Txt>{subtitle&&<Txt size={12} color={c.muted}>{subtitle}</Txt>}</View>{right||<Icon name="chevron-forward" size={17}/>}</Pressable>;}
export function openLink(url){Linking.openURL(url).catch(()=>Alert.alert('Bağlantı açılamadı','Daha sonra tekrar deneyebilirsin.'));}
export const s=StyleSheet.create({screen:{padding:16,paddingBottom:24,gap:16},row:{flexDirection:'row',alignItems:'center',gap:5},section:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12,marginTop:3},notice:{flexDirection:'row',alignItems:'flex-start',gap:10,padding:13,borderRadius:12,borderWidth:1},emptyIcon:{width:54,height:54,borderRadius:27,alignItems:'center',justifyContent:'center'},button:{minHeight:46,borderRadius:12,justifyContent:'center',alignItems:'center',flexDirection:'row',gap:8,paddingHorizontal:12},chip:{paddingHorizontal:12,minHeight:37,borderRadius:10,borderWidth:1,alignItems:'center',justifyContent:'center'},listRow:{flexDirection:'row',alignItems:'center',minHeight:66,paddingVertical:10,gap:12,borderBottomWidth:StyleSheet.hairlineWidth},listIcon:{width:40,height:40,borderRadius:12,alignItems:'center',justifyContent:'center'}});
