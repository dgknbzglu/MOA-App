import React,{useState} from 'react';
import {View,TextInput,Pressable} from 'react-native';
import {useTheme} from '../theme/tokens';
import {SeasonPicker,Screen,Txt,Icon,Card,Section,Tabs,Empty,PlayerPhoto,Notice,Button,s} from '../components/ui';
import {activeSeason,playerSeasons,playerList,topPlayers,getPlayer,stat} from '../services/catalog';
const positions=['KALECİ','DEFANS','ORTA SAHA','FORVET'];
export function Team({go}){
  const {c}=useTheme();const [season,setSeason]=useState(activeSeason);const [q,setQ]=useState('');
  const visible=playerList(season).filter(p=>(p.name+' '+(p.number||'')).toLocaleLowerCase('tr-TR').includes(q.toLocaleLowerCase('tr-TR')));
  const groups=[...positions,...new Set(visible.map(p=>p.position).filter(p=>!positions.includes(p)))];
  return <Screen>
    <View style={[s.row,{justifyContent:'space-between'}]}><Txt weight="900" size={24}>A Takım</Txt><Pressable onPress={()=>go('stats',{season})} accessibilityRole="button" style={[s.row,{gap:5}]}><Icon name="stats-chart-outline" color={c.accent}/><Txt color={c.accent} weight="700" size={12}>İstatistikler</Txt></Pressable></View>
    <SeasonPicker items={playerSeasons} value={season} onChange={setSeason}/>
    <View style={{flexDirection:'row',alignItems:'center',gap:9,backgroundColor:c.surface,borderRadius:12,borderWidth:1,borderColor:c.line,paddingHorizontal:13,minHeight:45}}><Icon name="search-outline"/><TextInput placeholder="Oyuncu veya forma numarası" placeholderTextColor={c.muted} value={q} onChangeText={setQ} style={{color:c.text,flex:1,fontSize:14,paddingVertical:9}}/><Pressable onPress={()=>setQ('')} accessibilityLabel="Aramayı temizle">{q!==''&&<Icon name="close-circle" size={20}/>}</Pressable></View>
    {visible.length?groups.map(pos=>{const rows=visible.filter(p=>p.position===pos);if(!rows.length)return null;return <View key={pos||'other'} style={{gap:10}}><Section title={pos||'Mevki belirtilmemiş'}/><View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>{rows.sort((a,b)=>Number(a.number||999)-Number(b.number||999)).map(p=><Pressable accessibilityRole="button" accessibilityLabel={p.name} key={p.id} onPress={()=>go('player',{id:p.id,season:p.season})} style={({pressed})=>[{width:'48%',flexGrow:1,maxWidth:'49%',borderRadius:16,backgroundColor:c.surface,borderColor:c.line,borderWidth:1,overflow:'hidden',opacity:pressed ? 0.78:1}]}><View style={{backgroundColor:c.surface2,height:135}}><PlayerPhoto player={p} style={{width:'100%',height:'100%'}}/><View style={{position:'absolute',top:9,left:9,borderRadius:9,backgroundColor:c.hero,paddingHorizontal:9,paddingVertical:5}}><Txt color="#FFF" size={18} weight="900">{p.number||'–'}</Txt></View></View><View style={{padding:12,gap:5}}><Txt weight="800" size={14} lines={2}>{p.name}</Txt><Txt color={c.muted} size={10}>{p.position||'—'}</Txt></View></Pressable>)}</View></View>;}):<Empty title="Oyuncu bulunamadı" body="Başka bir isim veya forma numarası ara." icon="search-outline"/>}
  </Screen>;
}
export function PlayerDetail({route}){
  const {c}=useTheme();const [tab,setTab]=useState('stats');const p=getPlayer(route.params.id,route.params.season);
  if(!p)return <Screen><Empty title="Oyuncu bulunamadı" body="Bu oyuncunun kaydı bulunamadı."/></Screen>;
  return <Screen>
    <View style={{backgroundColor:c.hero,borderRadius:18,overflow:'hidden'}}>
      <View style={{height:210,flexDirection:'row',alignItems:'center',paddingLeft:20}}>
        <View style={{flex:1,gap:8,zIndex:1}}><Txt color="#94BFFF" size={46} weight="900">{p.number||'–'}</Txt><Txt color="#FFFFFF" size={23} weight="900">{p.name}</Txt><Txt color="#BED7F5" weight="600" size={12}>{p.position||'—'}</Txt><Txt color="#BED7F5" size={12}>{p.season}</Txt></View>
        <PlayerPhoto player={p} style={{height:210,width:'48%'}}/>
      </View>
    </View>
    <Tabs items={[{id:'stats',label:'İstatistik'},{id:'matches',label:'Maç geçmişi'},{id:'photos',label:'Fotoğraflar'}]} value={tab} onChange={setTab}/>
    {tab==='stats'?<><Section title="Sezon performansı"/><View style={{flexDirection:'row',gap:9}}>{[['Maç',p.played],['Gol',p.goals],['Asist',p.assists]].map(([k,v])=><Card key={k} style={{flex:1,alignItems:'center',gap:5,padding:11}}><Txt color={c.accent} size={31} weight="900">{stat(v)}</Txt><Txt size={12} color={c.muted}>{k}</Txt></Card>)}</View><Card style={{gap:15}}>{[['Sarı kart',p.yellow,'#E5AF36'],['Kırmızı kart',p.red,c.bad]].map(([k,v,color])=><View key={k} style={[s.row,{justifyContent:'space-between'}]}><View style={[s.row,{gap:9}]}><View style={{width:10,height:15,borderRadius:2,backgroundColor:color}}/><Txt weight="600">{k}</Txt></View><Txt weight="800">{stat(v)}</Txt></View>)}</Card><Txt size={11} color={c.muted}>— : kaynakta değer bulunmuyor.</Txt></>:tab==='matches'?<Empty icon="football-outline" title="Oyuncu maç geçmişi" body="Maç bazlı istatistikler API'ye bağlandığında bu ekran doldurulacak."/>:<Empty icon="images-outline" title={p.galleryCount?p.galleryCount+' isim eşleşmeli kayıt':'Oyuncu galerisi'} body={p.galleryCount?'Eski players_photo tablosunda bu isme ait kayıtlar var. Fotoğraf dosyaları yedekte olmadığı için önizleme gösterilmiyor; eşleşme yönetici tarafından doğrulanmalı.':'Oyuncuya etiketlenen fotoğraflar, arşiv entegrasyonundan sonra burada görünecek.'}/>}
  </Screen>;
}
export function Statistics({route,go}){
  const {c}=useTheme();const [season,setSeason]=useState(route.params?.season||activeSeason);const [filter,setFilter]=useState('goals');
  const sorted=topPlayers(season,filter);
  return <Screen>
    <Txt weight="900" size={24}>Takım istatistikleri</Txt><SeasonPicker items={playerSeasons} value={season} onChange={setSeason}/><Tabs items={[{id:'goals',label:'Gol'},{id:'assists',label:'Asist'},{id:'played',label:'Maç'}]} value={filter} onChange={setFilter}/>
    {sorted.length?<Card style={{padding:12,gap:0}}>{sorted.map((p,i)=><Pressable accessibilityRole="button" onPress={()=>go('player',{id:p.id,season:p.season})} key={p.id} style={[s.row,{gap:11,paddingVertical:10,borderBottomWidth:i===sorted.length-1?0:1,borderColor:c.line}]}><Txt color={i===0?c.accent:c.muted} weight="800" center style={{width:24}}>{i+1}</Txt><PlayerPhoto player={p} style={{height:40,width:40,borderRadius:9}}/><View style={{flex:1,gap:3}}><Txt weight="700" size={13}>{p.name}</Txt><Txt color={c.muted} size={11}>{p.position||'—'}</Txt></View><Txt weight="900" size={21} color={c.accent}>{stat(p[filter])}</Txt></Pressable>)}</Card>:<Empty title="İstatistik bulunamadı" body="Bu sezon için kayıtlı değer yok."/>}
    <Notice body="Sıralama yalnızca SQL yedeğinde değeri belirli oyuncuları içerir; Anadolu Ligi genel sıralaması değildir."/>
  </Screen>;
}
