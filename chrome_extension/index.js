let myLeads = []
// myLeads.push('hotleadszzz')
const inputField = document.getElementById('input-el')
const saveButton = document.getElementById('input-btn')
const deleteBtn = document.getElementById('delete-btn')
const ulEl = document.getElementById('ul-el')
const tabBtn = document.getElementById("tab-btn")


const leadsFromLocalStorage = JSON.parse(localStorage.getItem('myLeads'))
console.log(leadsFromLocalStorage)

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    renders(myLeads)
}

const tabs = [
    {url: "https://www.linkedin.com/in/per-harald-borgen/"}
]

tabBtn.addEventListener('click',()=>{
    // Grab the URL of the current tab!
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        // since only one tab should be active and in the current window at once
        // the return variable should only have one entry
        var activeTab = tabs[0]
        var activeTabId = activeTab.id // or do whatever you need

    })
    myLeads.push(tabs[0].url)
    localStorage.setItem('myLeads', JSON.stringify(myLeads))
    renders(myLeads)
})

function renders(leads){
let listItems = ''
for(let x = 0; x<leads.length; x++){
    listItems += `<li>
        <a href="${leads[x]}" target="_blank">${leads[x]}</a>
    </li>`
}
// 3. Render the listItems inside the unordered list using ulEl.innerHTML
ulEl.innerHTML += listItems
}

deleteBtn.addEventListener('dblclick',()=>{
    localStorage.clear()
    myLeads = []
    renders(myLeads)
})

saveButton.addEventListener('click',()=>{
    myLeads.push(inputField.value)
    inputField.value = ' '
    localStorage.setItem('myLeads', JSON.stringify(myLeads))
    console.log(myLeads)
    renders(myLeads)
})

