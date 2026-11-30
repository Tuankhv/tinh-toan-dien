/* Service worker: lưu toàn bộ app vào máy để dùng offline.
   Khi sửa app, đổi VERSION để điện thoại tải bản mới. */
const VERSION='ttd-c380c11d-2';
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "fonts.css",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/maskable-192.png",
 "icons/maskable-512.png",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSMIG81Rb0.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSMIG86Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSMIG87Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSQI281Rb0.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSQI286Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HSQI287Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HTEJm81Rb0.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HTEJm86Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HTEJm87Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HToIW81Rb0.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HToIW86Rb0bcw.woff2",
 "fonts/bevietnampro-QdVMSTAyLFyeg_IDWvOJmVES_HToIW87Rb0bcw.woff2",
 "fonts/bevietnampro-QdVPSTAyLFyeg_IDWvOJmVES_Hw3BXo.woff2",
 "fonts/bevietnampro-QdVPSTAyLFyeg_IDWvOJmVES_Hw4BXoKZA.woff2",
 "fonts/bevietnampro-QdVPSTAyLFyeg_IDWvOJmVES_Hw5BXoKZA.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPx3cwhsk.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPx7cwhsk.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwg.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxPcwhsk.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxTcwhsk.woff2",
 "fonts/jetbrainsmono-tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPx_cwhsk.woff2"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    // Trang chính: lấy mạng nếu có (để nhận bản mới), mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html',{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})));
});
