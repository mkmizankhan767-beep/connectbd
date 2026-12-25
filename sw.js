importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
 apiKey:"AIzaSyDVcqJvbejMbIi01eOpSEqQ9PWx5CBvdF0",
 authDomain:"connectbd-b0875.firebaseapp.com",
 databaseURL:"https://connectbd-b0875-default-rtdb.asia-southeast1.firebasedatabase.app",
 projectId:"connectbd-b0875",
 storageBucket:"connectbd-b0875.firebasestorage.app",
 messagingSenderId:"951908126129",
 appId:"1:951908126129:web:fade732f0f85cf71dd0190"
});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 let d=payload.data||{};
 let isCall=d.call==='true';
 self.registration.showNotification(d.title||'ConnectBD',{
  body:d.body||'নতুন নোটিফিকেশন আসছে',
  icon:'icon.png',
  badge:'icon.png',
  vibrate:isCall?[500,300,500,300,500,300,500]:[300,150,300,150,500,150,500],
  tag:isCall?'incoming-call':(d.tag||'connectbd'),
  requireInteraction:isCall,
  actions:isCall?[
   {action:'accept',title:'ধরো'},
   {action:'reject',title:'কাটো'}
  ]:[],
  data:[STRIPPED]
 });
});
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim())});
self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{
 let data={title:'ConnectBD',body:'নতুন নোটিফিকেশন আসছে'};
 try{
  let json=e.data.json();
  if(json.from||json.data)return;
  data=json;
 }catch(err){}
 e.waitUntil(self.registration.showNotification(data.title,{
  body:data.body,icon:'icon.png',badge:'icon.png',
  vibrate:[300,150,300,150,500,150,500],tag:data.tag||'connectbd',
  requireInteraction:data.call===true,
  actions:data.call?[
   {action:'accept',title:'ধরো'},
   {action:'reject',title:'কাটো'}
  ]:[]
 }));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 let url=(e.notification.data&&e.notification.data.url)||'index.html';
 if(e.action==='reject')return;
 if(e.action==='accept')url='index.html?call=accept';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  if(list.length){
   list[0].postMessage({type:'notificationClick',action:e.action||''});
   return list[0].focus();
  }
  return clients.openWindow(url);
 }));
});
self.addEventListener('message',e=>{
 if(e.data&&e.data.type==='showNotification'){
  self.registration.showNotification(e.data.title,{
   body:e.data.body,icon:'icon.png',badge:'icon.png',
   vibrate:e.data.call?[500,300,500,300,500,300,500]:[200,100,200],
   tag:e.data.call?'incoming-call':'connectbd',
   requireInteraction:e.data.call===true,
   actions:e.data.call?[
    {action:'accept',title:'ধরো'},
    {action:'reject',title:'কাটো'}
   ]:[]
  });
 }
});
