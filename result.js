const tbody = document.querySelector("tbody");

const result = JSON.parse(window.localStorage.getItem("result")) || []

let num = 1;

result.forEach(e => {
  const tr = document.createElement("tr");
  const td = document.createElement("td");

  td.textContent = num++;

  tr.append(td);

  Object.values(e).forEach(el => {
    const td = document.createElement("td");
    td.textContent = el;
    tr.append(td);
  })

  tbody.append(tr);
});