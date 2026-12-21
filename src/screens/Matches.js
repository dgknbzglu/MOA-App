import React,{useState} from 'react';
import {View} from 'react-native';
import {useTheme} from '../theme/tokens';
import {SeasonPicker,Screen,Txt,Icon,Card,Section,Tabs,Button,Empty,Notice,MatchRow,MatchHero,Crest,s,openLink} from '../components/ui';
import {activeSeason,matchSeasons,forSeason,matchState,fmtDate,getMatch,stat,shortName,website} from '../services/catalog';

export function Matches({go}) {
  const {c}=useTheme();const [season,setSeason]=useState(activeSeason);const [filter,setFilter]=useState('all');
  const list=forSeason(season);
  const visible=list.filter(m=>filter==='all'||matchState(m)===filter);
  return <Screen>
    <Txt weight="800" size={24}>Fikstür & sonuçlar</Txt>
    <SeasonPicker items={matchSeasons} value={season} onChange={setSeason}/>
    <Tabs items={[{id:'all',label:'Tümü'},{id:'played',label:'Biten'},{id:'upcoming',label:'Yaklaşan'},{id:'review',label:'Teyit'}]} value={filter} onChange={setFilter}/>
    <View style={[s.row,{justifyContent:'space-between'}]}><Txt size={13} weight="700">{season}</Txt><Txt color={c.muted} size={12}>{visible.length} maç</Txt></View>
    {visible.length?visible.map(m=><MatchRow key={m.id} m={m} onPress={()=>go('match',{id:m.id})}/>):<Empty icon="calendar-outline" title="Maç bulunamadı" body="Bu filtre için kayıtlı maç yok. Başka bir sezon veya filtre seçebilirsin."/>}
  </Screen>;
}
export function MatchDetail({route,go}){
  const {c}=useTheme();const [tab,setTab]=useState('summary');
  const m=getMatch(route.params.id);
  if(!m)return <Screen><Empty title="Maç bulunamadı" body="Kayıt arşivde bulunamadı."/></Screen>;
  const state=matchState(m);const played=state==='played';
  return <Screen>
    <Card style={{backgroundColor:c.hero,borderColor:'#284A70',gap:18,padding:20}}>
      <Txt center size={12} color="#B9D4F3" weight="700">{m.season} {m.week?'· '+m.week+'. Hafta':''}</Txt>
      <View style={[s.row,{justifyContent:'space-between',gap:8}]}>
        {[[m.home,m.homeLogo],[m.away,m.awayLogo]].map(([n,u],i)=><React.Fragment key={i}>{i===1&&<View style={{alignItems:'center'}}><Txt size={33} color="#FFFFFF" weight="900">{played?stat(m.homeScore)+' : '+stat(m.awayScore):'– : –'}</Txt><Txt size={11} color="#B9D4F3">{played?'MS':state==='review'?'TEYİT GEREKLİ':'PLANLANDI'}</Txt></View>}<View style={{flex:1,alignItems:'center',gap:10}}><Crest name={n} url={u} size={70}/><Txt color="#FFFFFF" size={12} center weight="700" lines={2}>{shortName(n)}</Txt></View></React.Fragment>)}
      </View>
      <Txt center color="#C2D7F0" size={13}>{fmtDate(m.date,true)}</Txt>
    </Card>
    <Tabs scroll items={[{id:'summary',label:'Özet'},{id:'events',label:'Olaylar'},{id:'lineup',label:'Kadrolar'},{id:'photos',label:'Fotoğraflar'}]} value={tab} onChange={setTab}/>
    {tab==='summary'?<>
      {state==='review'&&<Notice title="Maç sonucu doğrulanmalı" icon="alert-circle-outline" body="Maç kaydı planlandı durumunda; tarih geçmiş veya geçersiz. Yedekteki skor kesin sonuç olarak gösterilmiyor."/>}
      <Section title="Maç bilgileri"/>
      <Card style={{gap:14}}>{[['Sezon',m.season],['Hafta',m.week?String(m.week):'—'],['Tarih',fmtDate(m.date,true)],['Durum',played?'Tamamlandı':state==='review'?'Teyit gerekli':'Planlandı']].map(([k,v])=><View key={k} style={[s.row,{justifyContent:'space-between',gap:15}]}><Txt size={13} color={c.muted}>{k}</Txt><Txt size={13} weight="700" style={{flexShrink:1,textAlign:'right'}}>{v}</Txt></View>)}</Card>
      {m.video&&/^[A-Za-z0-9_-]{11}$/.test(m.video)&&<Button icon="play-circle-outline" label="Maç videosunu izle" onPress={()=>openLink('https://www.youtube.com/watch?v='+m.video)}/>}
      {m.hasAlbum&&<Button secondary icon="images-outline" label="Maç galerisi" onPress={()=>go('album',{id:m.id})}/>}
    </>:tab==='events'?<Empty icon="time-outline" title="Maç olayları" body="Gol, asist ve kart olayları Anadolu Ligi maç detay API'si bağlandığında burada gösterilecek."/>:tab==='lineup'?<Empty icon="people-outline" title="Maç kadroları" body="Maça ait kadrolar ve oyuncu istatistikleri API bağlantısı sonrasında eklenecek."/>:<Card style={{gap:12}}><Txt weight="800" size={17}>Maç fotoğrafları</Txt><Txt color={c.muted} size={13}>{m.hasAlbum?'Bu maçın arşiv klasörü SQL yedeğinde kayıtlı. Fotoğraf dosyaları bu taslağa dahil edilmedi.':'Kayıtlı arşiv klasörü bulunamadı.'}</Txt>{m.hasAlbum&&<Button label="Arşiv kaydını aç" icon="images-outline" onPress={()=>go('album',{id:m.id})}/>}</Card>}
  </Screen>;
}
