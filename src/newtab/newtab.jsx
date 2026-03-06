document.addEventListener("DOMContentLoaded", ()=>{

const notes = document.querySelector('[data-testid="widget-notes"]')
const sessions = document.querySelector('[data-testid="widget-sessions"]')

chrome.storage.local.get(["notes","sessions"], (data)=>{

notes.innerText = data.notes || ""

const all = data.sessions || {}

Object.keys(all).forEach(name=>{

const div = document.createElement("div")

div.innerText = name

sessions.appendChild(div)

})

})

})