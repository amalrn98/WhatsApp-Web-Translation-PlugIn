importScripts("core.js");
"use strict";
const C=globalThis.WhatsAppFlagTranslatorCore;
const api=typeof browser!=="undefined"?browser:chrome;
api.runtime.onMessage.addListener((message,_sender,reply)=>{
 if(!message||message.action!=="translate")return false;
 C.translate(message.text,message.target).then(translation=>reply({ok:true,translation})).catch(error=>reply({ok:false,error:error&&error.message||"Translation failed."}));
 return true;
});
