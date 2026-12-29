const tbody = $("tbody");

const result = JSON.parse(window.localStorage.getItem("result")) || []

let num = 1;

result.forEach(e => {
  const tr = $("<tr>");
  const td = $("<td>");

  tr.addClass("border border-slate-400 h-12")
  td.addClass("w-10 text-center")
  td.text(num++);
  tr.append(td);

  Object.values(e).forEach(el => {
    const td = $("<td>");
    td.text(el);
    td.addClass("border border-slate-400 pl-2")
    tr.append(td);
  })

  tbody.append(tr);
});