document.addEventListener("DOMContentLoaded", () => {

const saveBtn = document.querySelector('[data-testid="save-session-btn"]')
const notesBtn = document.querySelector('[data-testid="save-notes-btn"]')
const textarea = document.querySelector('[data-testid="notes-textarea"]')
const sessionList = document.querySelector('[data-testid="sessions-list"]')
const openOptionsBtn = document.querySelector('[data-testid="open-options-btn"]')

openOptionsBtn.addEventListener("click", () => {
  chrome.runtime.openOptionsPage()
})
loadNotes()
loadSessions()

saveBtn.addEventListener("click", saveSession)
notesBtn.addEventListener("click", saveNotes)

function saveSession(){

const name = prompt("Session name")

chrome.tabs.query({currentWindow:true}, (tabs)=>{

const urls = tabs.map(tab => tab.url)

chrome.storage.local.get(["sessions"], (data)=>{

const sessions = data.sessions || {}

sessions[name] = urls

chrome.storage.local.set({sessions}, loadSessions)

})

})

}

function loadSessions(){

chrome.storage.local.get(["sessions"], (data)=>{

sessionList.innerHTML=""

const sessions = data.sessions || {}

Object.keys(sessions).forEach(name=>{

const btn = document.createElement("button")

btn.innerText = "Restore " + name

btn.setAttribute("data-testid","restore-session-"+name)

btn.onclick = ()=>{

chrome.windows.create({
url: sessions[name]
})

}

sessionList.appendChild(btn)

})

})

}

function saveNotes(){

chrome.storage.local.set({
notes: textarea.value
})

}

function loadNotes(){

chrome.storage.local.get(["notes"], (data)=>{
textarea.value = data.notes || ""
})

}

})