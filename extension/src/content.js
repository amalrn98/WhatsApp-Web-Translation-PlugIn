(()=>{"use strict";
const C=globalThis.WhatsAppFlagTranslatorCore;
if(!C||globalThis.__wftStarted)return;
globalThis.__wftStarted=true;
const api=typeof browser!=="undefined"?browser:chrome;
let settings=C.normalizeSettings(C.DEFAULT_SETTINGS),observer,scanQueued=false;
const cache=new C.BoundedCache(300),pending=new WeakMap(),processed=new WeakMap(),scanRoots=new Set();
const log=(...args)=>{if(settings.debugMode)console.debug("[WFT]",...args);};
async function loadSettings(){try{const stored=await api.storage.sync.get("translatorSettings");settings=C.normalizeSettings(stored.translatorSettings);}catch(error){console.warn("[WFT] Settings unavailable; defaults active.",error);}}
function flagOf(reaction){
 for(const node of [reaction,...reaction.querySelectorAll("[aria-label],[title],span,img")]){
  const values=["aria-label","title","alt"].map(name=>node.getAttribute&&node.getAttribute(name)).concat(node.textContent||"");
  for(const value of values){const flag=C.extractFlag(value);if(flag&&C.languageForFlag(flag))return flag;}
 }
 return null;
}
function reactionNodes(root){if(root.nodeType!==Node.ELEMENT_NODE)return[];const found=[];if(root.matches(C.REACTION_SELECTOR))found.push(root);found.push(...root.querySelectorAll(C.REACTION_SELECTOR));return found;}
function renderBubble(message,text,flag,isError){
 let bubble=message.querySelector(":scope > .wft-translation");
 if(!bubble){bubble=document.createElement("div");bubble.className="wft-translation";bubble.setAttribute("role","status");message.appendChild(bubble);}
 bubble.replaceChildren();bubble.classList.toggle("wft-error",Boolean(isError));
 if(isError){bubble.textContent="Translation failed: "+text;window.setTimeout(()=>bubble.isConnected&&bubble.remove(),7000);return;}
 if(settings.showFlag){const icon=document.createElement("span");icon.className="wft-flag";icon.textContent=flag+" ";bubble.appendChild(icon);}
 const output=document.createElement("span");output.className="wft-text";output.textContent=text;bubble.appendChild(output);
 bubble.style.setProperty("--wft-scale",String(settings.bubbleSize/100));
 if(settings.autoHide&&settings.duration>0)window.setTimeout(()=>bubble.isConnected&&bubble.remove(),settings.duration*1000);
}
async function processReaction(reaction){
 const flag=flagOf(reaction);if(!flag)return;
 const message=C.findMessageContainer(reaction);
 if(!message){log("Ignored ambiguous reaction: owning message not found.");return;}
 const source=C.extractMessageText(message);if(!source)return;
 const target=C.languageForFlag(flag),key=C.cacheKey(source,target);
 if(processed.get(reaction)===key||pending.has(reaction))return;
 const cached=settings.cacheTranslations?cache.get(key):undefined;
 if(cached){processed.set(reaction,key);renderBubble(message,cached,flag,false);return;}
 const controller=new AbortController();pending.set(reaction,controller);
 try{
  const response=await api.runtime.sendMessage({action:"translate",text:source,target});if(!response||response.ok!==true)throw Error(response&&response.error||"Translation service unavailable.");const result=response.translation;
  if(!message.isConnected||!reaction.isConnected)return;
  processed.set(reaction,key);
  if(settings.cacheTranslations)cache.set(key,result);
  renderBubble(message,result,flag,false);
 }catch(error){
  if(!controller.signal.aborted&&message.isConnected){processed.delete(reaction);renderBubble(message,error.message||"Provider unavailable.",flag,true);console.warn("[WFT] Translation failed:",error);}
 }finally{pending.delete(reaction);}
}
function scan(root){for(const reaction of reactionNodes(root))void processReaction(reaction);}
function queueScan(root){scanRoots.add(root);if(scanQueued)return;scanQueued=true;queueMicrotask(()=>{scanQueued=false;const roots=Array.from(scanRoots);scanRoots.clear();for(const root of roots)scan(root);});}
function startObserver(){
 const target=document.body||document.documentElement;if(!target)return;
 observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===Node.ELEMENT_NODE)queueScan(node);});
 observer.observe(target,{childList:true,subtree:true});
 scan(target);log("Document observer attached; scans remain limited to inserted subtrees.");
}
api.runtime.onMessage.addListener((message,_sender,reply)=>{
 if(message&&message.action==="ping"){reply({status:"active"});return false;}
 if(message&&message.action==="settingsUpdated"){settings=C.normalizeSettings(message.data);reply({status:"updated"});return false;}
 return false;
});
api.storage.onChanged.addListener((changes,area)=>{if(area==="sync"&&changes.translatorSettings)settings=C.normalizeSettings(changes.translatorSettings.newValue);});
loadSettings().finally(()=>{if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startObserver,{once:true});else startObserver();});
window.addEventListener("pagehide",()=>{if(observer)observer.disconnect();document.querySelectorAll(".wft-translation").forEach(node=>node.remove());},{once:true});
})();