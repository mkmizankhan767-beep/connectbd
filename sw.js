self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim())});
self.addEventListener('push',e=>{
  let data={title:'ConnectBD',body:'নতুন নোটিফিকেশন আসছে'};
  try{data=e.data.json()}catch(err){}
  e.waitUntil(self.registration.showNotification(data.title,{
    body:data.body,icon:'icon.png',badge:'icon.png',
    vibrate:[300,150,300,150,500,150,500],tag:data.tag||'connectbd',
    requireInteraction:data.call===true,
    actions:data.call?[
      {action:'accept',title:'📞 ধরো'},
      {action:'reject',title:'❌ কাটো'}
    ]:[]
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    if(list.length)return list[0].focus();
    return clients.openWindow('connectbd.html');
  }));
});
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='showNotification'){
    self.registration.showNotification(e.data.title,{
      body:e.data.body,icon:'icon.png',badge:'icon.png',
      vibrate:e.data.call?[500,300,500,300,500,300,500]:[200,100,200],
      tag:e.data.call?'incoming-call':'connectbd',
      requireInteraction:e.data.call===true
    });
  }
});
