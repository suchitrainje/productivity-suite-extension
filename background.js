chrome.runtime.onInstalled.addListener(()=>{

chrome.contextMenus.create({
id:"addToNotes",
title:"Add page to notes",
contexts:["page"]
})

})

chrome.contextMenus.onClicked.addListener((info,tab)=>{

if(info.menuItemId==="addToNotes"){

chrome.storage.local.get(["notes"], (data)=>{

const notes = data.notes || ""

const updated = notes + "\n" + tab.title + " - " + tab.url

chrome.storage.local.set({notes:updated})

})

}

})

chrome.tabs.onUpdated.addListener((tabId,changeInfo,tab)=>{

if(changeInfo.status === "loading"){

chrome.storage.sync.get(["blockedSites"], (data)=>{

const blocked = data.blockedSites || []

if(tab.url){

const hostname = new URL(tab.url).hostname

if(blocked.includes(hostname)){

chrome.tabs.update(tabId,{
url: chrome.runtime.getURL("blocked.html")
})

}

}

})

}

})