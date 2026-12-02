const test=require("node:test"),assert=require("node:assert/strict"),C=require("../extension/src/core.js");
test("flag mapping",()=>{assert.equal(C.languageForFlag("🇮🇳"),"hi");assert.equal(C.languageForFlag("🇧🇷"),"pt-BR");assert.equal(C.languageForFlag("🇬🇧"),"en");assert.equal(C.languageForFlag("🏳️"),null);});
test("flag extraction",()=>{assert.equal(C.extractFlag("translate 🇫🇷 please"),"🇫🇷");assert.equal(C.extractFlag("none"),null);});
test("normalization and cache key",()=>{assert.equal(C.normalizeText(" hello\n world "),"hello world");assert.equal(C.cacheKey("hello","fr"),"fr:hello");assert.notEqual(C.cacheKey("hello","fr"),C.cacheKey("hello","de"));});
test("rejects invalid or fabricated translations",()=>{assert.equal(C.isUsableTranslation("hello",""),false);assert.equal(C.isUsableTranslation("hello","hello"),false);assert.equal(C.isUsableTranslation("hello","[DEMO] Translation to French"),false);assert.equal(C.isUsableTranslation("hello","bonjour"),true);});
test("settings bounds",()=>{assert.deepEqual(C.normalizeSettings({duration:9999,bubbleSize:20,debugMode:1}),{duration:600,bubbleSize:70,autoHide:true,showFlag:true,cacheTranslations:true,debugMode:false});});
test("LRU eviction",()=>{const c=new C.BoundedCache(2);c.set("a",1);c.set("b",2);c.get("a");c.set("c",3);assert.equal(c.get("b"),undefined);assert.equal(c.size,2);});
test("association fails closed",()=>{assert.equal(C.findMessageContainer(null),null);assert.equal(C.extractMessageText(null),"");});
test("translation fallback validates output",async()=>{const f=async u=>String(u).includes("libretranslate.de")?{ok:false,status:503}:{ok:true,json:async()=>({responseData:{translatedText:"hola"}})};assert.equal(await C.translate("hello","es",{fetch:f,timeoutMs:1000}),"hola");});
