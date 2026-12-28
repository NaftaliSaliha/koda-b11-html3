const survey = document.querySelector("form");
const result = JSON.parse(window.localStorage.getItem("result")) || []

survey.addEventListener("submit", function (event) {
  event.preventDefault();

  const form = new FormData(event.target);
  const data = Object.fromEntries(form.entries());

  data.product = form.getAll("product");

  result.push(data);
  window.localStorage.setItem("result", JSON.stringify(result));

  survey.reset();
  window.location.href = "/3/result.html";
})