document.addEventListener("DOMContentLoaded", ()=>{

const input = document.querySelector('[data-testid="block-hostname-input"]')
const addBtn = document.querySelector('[data-testid="add-block-btn"]')
const list = document.querySelector('[data-testid="blocked-sites-list"]')
const exportBtn = document.querySelector('[data-testid="export-data-btn"]')

loadBlocked()

addBtn.onclick = ()=>{

const host = input.value

chrome.storage.sync.get(["blockedSites"], (data)=>{

const blocked = data.blockedSites || []

blocked.push(host)

chrome.storage.sync.set({blockedSites:blocked}, loadBlocked)

})

}

function loadBlocked(){

chrome.storage.sync.get(["blockedSites"], (data)=>{

list.innerHTML=""

const sites = data.blockedSites || []

sites.forEach(site=>{

const li = document.createElement("li")

li.innerText = site

list.appendChild(li)

})

})

}

exportBtn.onclick = ()=>{

chrome.storage.local.get(["sessions","notes"], (local)=>{

chrome.storage.sync.get(["blockedSites"], (sync)=>{

const data = {

sessions: local.sessions || {},
notes: local.notes || "",
blockedSites: sync.blockedSites || []

}

const blob = new Blob([JSON.stringify(data)],{type:"application/json"})

const url = URL.createObjectURL(blob)

const a = document.createElement("a")

a.href = url

a.download = "productivity_suite_export.json"

a.click()

})

})

}

})