const survey = $("form");
const result = JSON.parse(window.localStorage.getItem("result")) || []

survey.on("submit", function (event) {
  event.preventDefault();

  const form = new URLSearchParams($(this).serialize());
  const data = Object.fromEntries(form.entries());

  data.product = form.getAll("product");

  result.push(data);
  window.localStorage.setItem("result", JSON.stringify(result));

  survey.trigger("reset");
  window.location.href = "/3/result.html";
})