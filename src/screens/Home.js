import React from 'react';
import {View,Pressable,StyleSheet} from 'react-native';
import {useTheme} from '../theme/tokens';
import {Screen,Txt,Icon,Card,Section,Photo,MatchHero,Notice,s} from '../components/ui';
import {heroPhoto,imageMap,clubPhoto} from '../data/images';
import {activeSeason,forSeason,matchState,form,teams,playerList,topPlayers,news,fmtDate,isClub,stat} from '../services/catalog';

export function NewsTile({item,go}) {
  const {c}=useTheme();
  return <Card onPress={()=>go('article',{id:item.id})} style={{padding:0,overflow:'hidden'}}>
    <Photo source={imageMap[item.image]||clubPhoto} style={{width:'100%',height:136}}/>
    <View style={{padding:13,gap:6}}><Txt size={11} color={c.accent} weight="700">{fmtDate(item.date)}</Txt><Txt size={15} weight="800" lines={2}>{item.title}</Txt></View>
  </Card>;
}
export function Home({go,tab}) {
  const {c}=useTheme();const list=forSeason(activeSeason);
  const played=list.filter(m=>matchState(m)==='played');
  const next=list.filter(m=>matchState(m)==='upcoming').reverse()[0];
  const last=played[0];const selected=next||last;
  const leaders=[['Gol lideri','goals'],['Asist lideri','assists']].map(([label,key])=>({label,key,p:topPlayers(activeSeason,key)[0]}));
  const rank=teams.find(t=>isClub(t.name))?.rank;
  return <Screen>
    <View style={styles.banner}>
      <Photo source={heroPhoto} style={StyleSheet.absoluteFillObject}/>
      <View style={[StyleSheet.absoluteFillObject,{backgroundColor:'rgba(4,17,37,.57)'}]}/>
      <View style={{gap:7,flex:1,justifyContent:'flex-end'}}><Txt color="#D6E7FF" weight="700" size={12}>{activeSeason.toUpperCase()}</Txt><Txt color="#FFFFFF" size={29} weight="900" style={{letterSpacing:.2,lineHeight:32}}>BİZ MOHICANS'IZ.</Txt><Txt color="#E0EBFC" size={13}>Mohicans of Anatolia</Txt></View>
    </View>
    {selected&&<MatchHero m={selected} onPress={()=>go('match',{id:selected.id})}/>}
    <View style={{flexDirection:'row',gap:9}}>
      {[{n:rank?rank+'.':'—',l:'Lig sırası',i:'trophy-outline',action:()=>tab('league')},{n:played.length,l:'Onaylı maç',i:'football-outline',action:()=>tab('matches')},{n:playerList(activeSeason).length,l:'Oyuncu',i:'people-outline',action:()=>tab('team')}].map(a=><Card key={a.l} onPress={a.action} style={{flex:1,padding:11,gap:5}}><Icon name={a.i} size={18} color={c.accent}/><Txt size={25} weight="900">{a.n}</Txt><Txt size={11} color={c.muted}>{a.l}</Txt></Card>)}
    </View>
    <Card style={{gap:13}}>
      <View style={[s.row,{justifyContent:'space-between'}]}><Txt weight="800" size={16}>Son 5 maç</Txt><Txt size={11} color={c.muted}>Eski → Yeni</Txt></View>
      <View style={{flexDirection:'row',gap:8}}>{played.slice(0,5).reverse().map(m=>{let r=form(m);let color=r==='G'?c.good:r==='M'?c.bad:c.warning;return <Pressable key={m.id} accessibilityRole="button" onPress={()=>go('match',{id:m.id})} style={{flex:1,alignItems:'center',paddingVertical:10,borderRadius:9,backgroundColor:color}}><Txt color="#FFFFFF" weight="900" size={15}>{r}</Txt></Pressable>;})}</View>
      <Txt color={c.muted} size={11}>G Galibiyet · B Beraberlik · M Mağlubiyet</Txt>
    </Card>
    <Section title="Takım liderleri" action="İstatistikler" onPress={()=>go('stats')}/>
    <View style={{flexDirection:'row',gap:10}}>{leaders.map(({label,key,p})=>p&&<Card key={key} onPress={()=>go('player',{id:p.id,season:p.season})} style={{flex:1,gap:6,padding:12}}><Txt color={c.muted} size={11}>{label}</Txt><Txt color={c.accent} weight="900" size={27}>{stat(p[key])}</Txt><Txt weight="700" size={13} lines={2}>{p.name}</Txt></Card>)}</View>
    <Section title="Kulüpten haberler" action="Tümü" onPress={()=>go('news')}/>
    {news.slice(0,2).map(item=><NewsTile key={item.id} item={item} go={go}/>)}
    <Notice title="Arşiv verisi" body="Bu taslak SQL yedeğindeki verileri gösterir. Canlı senkronizasyon henüz bağlı değil."/>
  </Screen>;
}
const styles=StyleSheet.create({banner:{height:160,overflow:'hidden',borderRadius:18,padding:18,backgroundColor:'#112D50',justifyContent:'flex-end'}});
