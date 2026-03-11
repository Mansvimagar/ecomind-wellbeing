const form = document.getElementById("carbonForm")
const result = document.getElementById("carbonResult")

let carbonChart = null


form.addEventListener("submit", async function(e){

e.preventDefault()

const hours = Number(document.getElementById("hours").value)
const device = document.getElementById("device").value

const factor = {
laptop: 0.05,
phone: 0.02,
tablet: 0.03,
desktop: 0.07
}

const carbon = hours * factor[device]

result.innerText = "Carbon Emission: " + carbon.toFixed(2) + " kg CO2"

try{

await fetch("http://localhost:5000/api/carbon",{
method: "POST",
headers:{
"Content-Type": "application/json"
},
body: JSON.stringify({
device: device,
hours: hours,
carbon: carbon
})
})

loadHistory()

}catch(err){
console.log("Error saving carbon data:", err)
}

})



async function loadHistory(){

try{

const res = await fetch("http://localhost:5000/api/carbon")
const data = await res.json()

let rows = ""
let total = 0

data.forEach(item => {

rows += `
<tr>
<td>${item.device}</td>
<td>${item.hours}</td>
<td>${item.carbon}</td>
</tr>
`

total += item.carbon

})

document.getElementById("history").innerHTML = rows

document.getElementById("totalCarbon").innerText =
total.toFixed(2) + " kg CO2"


let score = ""

if(total < 1){
score = "🌱 Excellent"
}
else if(total < 3){
score = "🌿 Good"
}
else if(total < 6){
score = "⚠ Moderate"
}
else{
score = "❌ High Carbon Usage"
}

document.getElementById("ecoScore").innerText = score

createChart(data)

}catch(err){
console.log("Error loading carbon history:", err)
}

}



function createChart(data){

let deviceTotals = {}

data.forEach(item => {

if(!deviceTotals[item.device]){
deviceTotals[item.device] = 0
}

deviceTotals[item.device] += item.carbon

})

const labels = Object.keys(deviceTotals)
const values = Object.values(deviceTotals)

const ctx = document.getElementById("carbonChart")

if(carbonChart){
carbonChart.destroy()
}

carbonChart = new Chart(ctx,{
type: "bar",
data: {
labels: labels,
datasets: [{
label: "Carbon Emission (kg CO2)",
data: values
}]
},
options: {
responsive: true
}
})

}



loadHistory()