import React,{useState} from 'react';
import {View,Pressable} from 'react-native';
import {useTheme} from '../theme/tokens';
import {Screen,Txt,Card,Section,Tabs,Crest,Notice,Empty,Button,s} from '../components/ui';
import {teams,isClub,activeSeason} from '../services/catalog';
export function League({go}){
  const {c}=useTheme();const [tab,setTab]=useState('standings');
  return <Screen>
    <Card style={{backgroundColor:c.hero,borderColor:'#2B4D75',gap:6}}><Txt color="#AFCDF4" size={11} weight="700">ANADOLU LİGİ</Txt><Txt color="#FFF" weight="900" size={25}>{activeSeason}</Txt><Txt color="#BED7F4" size={13}>Lig merkezi</Txt></Card>
    <Tabs items={[{id:'standings',label:'Puan durumu'},{id:'fixtures',label:'Lig fikstürü'},{id:'stats',label:'İstatistik'}]} value={tab} onChange={setTab}/>
    {tab==='standings'?<>
      <Section title="Takım sıralaması"/>
      <Notice body="Yedekte yalnızca sıra ve takım bilgileri bulunuyor. Puan, maç sayısı ve averaj canlı API bağlantısında gelecek."/>
      <Card style={{padding:0,overflow:'hidden'}}><View style={[s.row,{paddingHorizontal:12,paddingVertical:12,backgroundColor:c.surface2}]}><Txt color={c.muted} weight="700" size={11} style={{width:31}}>SIRA</Txt><Txt color={c.muted} weight="700" size={11} style={{flex:1}}>TAKIM</Txt><Txt color={c.muted} weight="700" size={11}>PUAN</Txt></View>
      {teams.map(t=><View key={t.id} style={[s.row,{gap:10,paddingHorizontal:12,paddingVertical:12,borderTopWidth:1,borderColor:c.line,backgroundColor:isClub(t.name)?c.subtle:c.surface}]}><Txt weight="800" color={isClub(t.name)?c.accent:c.muted} center style={{width:28}}>{t.rank}</Txt><Crest name={t.name} url={t.logo} size={30}/><Txt weight={isClub(t.name)?'900':'600'} size={12} style={{flex:1}}>{t.name}</Txt><Txt size={13} color={c.muted} center style={{width:35}}>—</Txt></View>)}</Card>
    </>:tab==='fixtures'?<Empty icon="calendar-outline" title="Lig fikstürü" body="Yedekte yalnızca Mohicans maçları var. Diğer takımların fikstürü ve sonuçları merkezi API bağlandığında gösterilecek."/>:<><Empty icon="stats-chart-outline" title="Lig istatistikleri" body="Anadolu Ligi genel gol ve asist krallığı sonraki sürüme planlandı."/><Button label="Mohicans istatistikleri" icon="podium-outline" onPress={()=>go('stats')}/></>}
  </Screen>;
}
