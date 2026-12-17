const form = document.querySelector("#contactformulier");
const topic = form.elements.namedItem("zuil");
const fields = form.querySelector(".form-fields");
const success = document.querySelector("#formulierontvangen");
const status = document.querySelector("#formulierstatus");
const title = document.querySelector("#formuliertitel");
const submitButton = form.querySelector("[type=submit]");
const topics = {
  koopman: "De Koopman · Bestellen en afhalen",
  bestellen: "De Koopman · Bestellen en afhalen",
  afhalen: "De Koopman · Bestellen en afhalen",
  wijsneus: "De Wijsneus · Informatie en navigatie",
  blikvanger: "De Blikvanger · Entertainment en interactie",
  anders: "Een ander idee",
};
const requestedTopic = topics[new URLSearchParams(location.search).get("zuil")];

if (requestedTopic) topic.value = requestedTopic;

function showSuccess() {
  fields.hidden = true;
  success.hidden = false;
  title.textContent = "Bericht ontvangen.";
  title.focus();
}

if (new URLSearchParams(location.search).has("verstuurd")) showSuccess();

form.addEventListener("submit", async event => {
  event.preventDefault();
  status.hidden = true;
  submitButton.disabled = true;
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!response.ok) throw new Error(String(response.status));
    showSuccess();
  } catch {
    status.hidden = false;
    status.textContent = "Versturen lukte niet. Probeer het nog eens.";
    submitButton.disabled = false;
  }
});
