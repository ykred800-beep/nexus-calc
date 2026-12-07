/* 日本語データを同梱ファイルから渡すためのワーカー入口 */
importScripts("jpn-data.js");
const _fetch=self.fetch.bind(self);
self.fetch=(u,o)=>{
  if(String(u).endsWith("/jpn.traineddata.gz")){
    const s=atob(self.JPN_TRAINEDDATA_B64),b=new Uint8Array(s.length);
    for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
    return Promise.resolve(new Response(b,{status:200}));
  }
  return _fetch(u,o);
};
importScripts("worker.min.js");
