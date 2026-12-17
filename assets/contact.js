const form = document.querySelector("#contactformulier");
const address = document.querySelector("#contactadres");
const topic = form.elements.namedItem("zuil");
const help = document.querySelector("#mailhulp");
const status = document.querySelector("#mailstatus");
const copy = help.querySelector("button");
const requestedTopic = new URLSearchParams(location.search).get("zuil");
const topicValue = ["bestellen", "afhalen"].includes(requestedTopic) ? "koopman" : requestedTopic;

if (Array.from(topic.options).some(option => option.value === topicValue)) {
  topic.value = topicValue;
}

function readDraft() {
  const values = new FormData(form);
  const subject = `De Verzuiling | ${topic.selectedOptions[0].textContent}`;
  const signature = [values.get("naam").trim(), values.get("bedrijf").trim()]
    .filter(Boolean)
    .join("\r\n");
  const body = `${values.get("bericht").trim()}\r\n\r\n${signature}`;
  return { subject, body };
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const { subject, body } = readDraft();
  help.hidden = !navigator.clipboard;
  status.hidden = true;
  location.href = `${address.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

copy.addEventListener("click", async () => {
  if (!form.reportValidity()) return;
  const { body } = readDraft();
  status.hidden = false;
  try {
    await navigator.clipboard.writeText(body);
    status.textContent = "Je bericht is gekopieerd.";
  } catch {
    status.textContent = "Kopiëren is niet gelukt. Selecteer de tekst in het berichtveld om die handmatig te kopiëren.";
  }
});

form.hidden = false;
