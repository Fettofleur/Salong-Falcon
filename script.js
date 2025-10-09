let username = "Admin";
let password = "Gehad2025";
function login() {
  let u = document.getElementById('username').value;
  let p = document.getElementById('password').value;
  if (u === username && p === password) {
    document.getElementById('login').style.display = 'none';
    document.getElementById('panel').style.display = 'block';
    loadPrices();
  } else alert("Fel inloggningsuppgifter!");
}
function loadPrices() {
  fetch('prices.json').then(r=>r.json()).then(data=>{
    let tbody = document.querySelector('#editTable tbody');
    tbody.innerHTML = '';
    data.forEach((item,i)=>addRow(item.service,item.price));
  });
}
function addRow(service='',price='') {
  let tbody = document.querySelector('#editTable tbody');
  let row = document.createElement('tr');
  row.innerHTML = `<td contenteditable='true' oninput='autoSave()'>${service}</td>
                   <td contenteditable='true' oninput='autoSave()'>${price}</td>
                   <td><button onclick='this.parentElement.parentElement.remove();autoSave();'>🗑️</button></td>`;
  tbody.appendChild(row);
  autoSave();
}
function autoSave() {
  let rows = document.querySelectorAll('#editTable tbody tr');
  let data = [];
  rows.forEach(r=>{
    let tds = r.querySelectorAll('td');
    data.push({service: tds[0].innerText, price: tds[1].innerText});
  });
  fetch('prices.json', {method:'PUT', body: JSON.stringify(data)}).catch(()=>{});
}
