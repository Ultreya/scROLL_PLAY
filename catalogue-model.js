(function(root){
 'use strict';
 function fold(text){return String(text||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();}
 function artistKey(text){return fold(text).replace(/^the\s+/,'');}
 function letter(text){var c=artistKey(text).charAt(0).toUpperCase();return /[A-Z]/.test(c)?c:'#';}
 function key(row){return row.workKey||fold(row.artist)+'|'+fold(row.title).replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();}
 function piano(row){return row.instrument==='piano'||row.instrument==='piano-part'||!!row.legacyChunk;}
 function matches(row,state){
  var words=fold(state.query).trim().split(/\s+/).filter(Boolean),artists=row.artists||[row.artist||''];
  return words.every(function(q){return fold([row.title,row.artist,row.arrangement].join(' ')).includes(q);})&&
   (!state.artist||artists.some(function(a){return fold(a)===fold(state.artist);}))&&
   (!state.collection||state.collection==='all'||(row.collections||[]).includes(state.collection))&&
   (!state.genre||(row.genres||[row.genre]).includes(state.genre))&&(!state.era||String(row.era||'').split(' / ').includes(state.era))&&
   (!state.decade||row.decade===state.decade)&&(!state.letter||artists.some(function(a){return letter(a)===state.letter;}));
 }
 function compare(a,b,sort){var x=sort==='artist'?[artistKey(a.artist),a.title]:[a.title,a.artist],y=sort==='artist'?[artistKey(b.artist),b.title]:[b.title,b.artist];return String(x[0]||'').localeCompare(String(y[0]||''),undefined,{sensitivity:'base',numeric:true})||String(x[1]||'').localeCompare(String(y[1]||''),undefined,{sensitivity:'base',numeric:true});}
 function select(rows,state){return rows.filter(function(r){return matches(r,state);}).sort(function(a,b){return compare(a,b,state.sort);});}
 function rank(row){var votes=Math.max(0,+row.ratingCount||0),rating=Math.max(0,Math.min(5,+row.rating||0));return (row.instrument==='piano'?100:piano(row)?70:0)+(votes?10+(rating*votes+4*5)/(votes+5):0)+(row.collections?.includes('added')?0.2:0);}
 function group(rows,sort){var map=new Map();rows.forEach(function(row){var k=key(row);if(!map.has(k))map.set(k,[]);map.get(k).push(row);});return Array.from(map.values()).map(function(versions){versions.sort(function(a,b){return rank(b)-rank(a)||(+b.ratingCount||0)-(+a.ratingCount||0)||String(a.id).localeCompare(String(b.id));});return Object.assign({},versions[0],{versions:versions,collections:Array.from(new Set(versions.flatMap(function(v){return v.collections||[];})))});}).sort(function(a,b){return compare(a,b,sort);});}
 function page(rows,index,size){var count=Math.max(1,Math.ceil(rows.length/size)),current=Math.max(0,Math.min(index,count-1));return {rows:rows.slice(current*size,(current+1)*size),index:current,pages:count,total:rows.length};}
 function unique(values){return Array.from(new Set(values.filter(Boolean))).sort(function(a,b){if(a==='Not listed')return 1;if(b==='Not listed')return -1;return a.localeCompare(b,undefined,{sensitivity:'base',numeric:true});});}
 function facets(rows){return {artists:unique(rows.flatMap(function(r){return r.artists||[r.artist];})),genres:unique(rows.flatMap(function(r){return r.genres||[r.genre];})),eras:unique(rows.flatMap(function(r){return String(r.era||'').split(' / ');})),decades:unique(rows.map(function(r){return r.decade;}))};}
 function artists(rows){var map=new Map();group(rows).forEach(function(row){(row.artists||[row.artist]).filter(Boolean).forEach(function(name){if(!map.has(name))map.set(name,{name:name,count:0,letter:letter(name)});map.get(name).count++;});});return Array.from(map.values()).sort(function(a,b){return artistKey(a.name).localeCompare(artistKey(b.name),undefined,{sensitivity:'base',numeric:true});});}
 var api={fold:fold,select:select,page:page,facets:facets,group:group,piano:piano,rank:rank,artists:artists,letter:letter};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ScrollCatalogue=api;
})(typeof window!=='undefined'?window:globalThis);
