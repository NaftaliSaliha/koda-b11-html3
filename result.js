const tbody = $("tbody");

const result = JSON.parse(window.localStorage.getItem("result")) || []

let num = 1;

result.forEach(e => {
  const tr = $("<tr>");
  const td = $("<td>");

  td.text(num++);

  tr.append(td);

  Object.values(e).forEach(el => {
    const td = $("<td>");
    td.text(el);
    tr.append(td);
  })

  tbody.append(tr);
});