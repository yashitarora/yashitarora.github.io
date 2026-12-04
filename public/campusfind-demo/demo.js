const examples = {
  bottle: {
    matches: [
      { name: "Blue steel bottle near the library", score: 91, reason: "Same category, colour and material. Found the next day near the reported location." },
      { name: "Blue plastic bottle near the sports hall", score: 52, reason: "Same category and colour. Material and location differ." },
    ],
    claims: ["My initials are on a sticker below the lid.", "I lost a blue bottle near the sports hall."],
  },
  keys: {
    matches: [
      { name: "Two keys on a red keyring near the café", score: 87, reason: "Same category, red keyring and number of keys. The locations are nearby." },
      { name: "Single key on a black keyring", score: 46, reason: "Same category. The colour and number of keys differ." },
    ],
    claims: ["The red keyring has a tiny house charm and two keys.", "I lost a single key with a black keyring."],
  },
};

const report = document.querySelector("#report");
const suggestions = document.querySelector("#suggestions");
const claimList = document.querySelector("#claims");
const feedback = document.querySelector("#feedback");
const handover = document.querySelector("#handover");
let approvedClaim = null;
let handedOver = false;

function paragraph(text) {
  const element = document.createElement("p");
  element.textContent = text;
  return element;
}

function render() {
  const example = examples[report.value];
  suggestions.replaceChildren(...example.matches.map(({ name, score, reason }) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = `${name} · ${score}/100`;
    item.append(title, paragraph(reason));
    return item;
  }));

  document.querySelector("#found-item").textContent = example.matches[0].name;
  document.querySelector("#item-status").textContent =
    handedOver ? "Resolved" : approvedClaim === null ? "Available" : "Handover pending";
  handover.disabled = approvedClaim === null || handedOver;

  claimList.replaceChildren(...example.claims.map((detail, index) => {
    const item = document.createElement("li");
    item.append(paragraph(detail));

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `Approve claim ${index + 1}`;
    button.disabled = approvedClaim !== null;
    button.addEventListener("click", () => {
      approvedClaim = index;
      render();
      handover.focus();
      feedback.textContent = "Item reserved. A competing claim was closed. Confirm handover after the item is returned.";
    });

    const state = approvedClaim === null ? "Pending review"
      : approvedClaim !== index ? "Closed after competing approval"
      : handedOver ? "Handed over" : "Approved";
    item.append(paragraph(state));
    if (approvedClaim === null) item.append(button);
    return item;
  }));
}

function reset() {
  approvedClaim = null;
  handedOver = false;
  feedback.textContent = "";
  render();
}

handover.addEventListener("click", () => {
  handedOver = true;
  render();
  document.querySelector("#reset").focus();
  feedback.textContent = "Handover recorded. The item is now resolved.";
});

report.addEventListener("change", reset);
document.querySelector("#reset").addEventListener("click", reset);
render();
