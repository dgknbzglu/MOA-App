import React, {createContext, useContext, useEffect, useState} from 'react';
import {useColorScheme} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const space = {xs:4, sm:8, md:12, lg:16, xl:24, xxl:32};
export const radii = {sm:8, md:12, lg:18, pill:999};
export const type = {caption:11, label:12, body:14, medium:16, section:19, large:25, score:34};
const common = {brand:'#285BAB', hero:'#102B50', heroDeep:'#08172B', white:'#FFFFFF', onBrand:'#FFFFFF', good:'#1D9F70', bad:'#CF5258', warning:'#C88B31'};
const palettes = {
  dark: {...common,bg:'#091321',surface:'#122136',surface2:'#192B43',line:'#253852',text:'#F3F7FD',muted:'#A4B4CA',accent:'#77ADFF',subtle:'#142D4C'},
  light: {...common,bg:'#F0F4F9',surface:'#FFFFFF',surface2:'#F7F9FC',line:'#DDE5EF',text:'#142740',muted:'#607189',accent:'#225AAE',subtle:'#E3EEFF'}
};
const ThemeContext = createContext(null);
export function ThemeProvider({children}) {
  const system=useColorScheme();
  const [mode,setMode]=useState('system');
  useEffect(()=>{let active=true; AsyncStorage.getItem('moa.theme.v1').then(v=>{if(active&&['light','dark','system'].includes(v))setMode(v);}).catch(()=>{}); return()=>{active=false;};},[]);
  const changeMode=v=>{setMode(v); AsyncStorage.setItem('moa.theme.v1',v).catch(()=>{});};
  const dark=(mode==='system'?system:mode)==='dark';
  return <ThemeContext.Provider value={{c:palettes[dark?'dark':'light'],dark,mode,changeMode}}>{children}</ThemeContext.Provider>;
}
export const useTheme=()=>useContext(ThemeContext);
