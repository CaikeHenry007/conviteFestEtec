// Personalize these details before sharing the invitation.
const INVITE = {
  eventName: "Festival da ETEC",
  eventDate: "10/12",
  // Use country code + area code + number, digits only (example: 5511999999999).
  // Leave empty to open WhatsApp's share screen with the answers filled in.
  whatsappNumber: "5519989703589",
};

const eventName = document.querySelector("#event-name");
const eventDate = document.querySelector("#event-date");
const form = document.querySelector("#invite-form");
const yes = document.querySelector("#accept-yes");
const details = document.querySelector("#details");
const noButton = document.querySelector("#no-button");
const hint = document.querySelector("#choice-hint");

eventName.textContent = INVITE.eventName;
eventDate.textContent = INVITE.eventDate;

function unlockDetails() {
  if (!yes.checked) return;
  details.classList.add("unlocked");
  details.removeAttribute("inert");
  details.setAttribute("aria-hidden", "false");
  hint.textContent = "Ótimo! Agora me passa algumas informações ✨";
}

yes.addEventListener("change", unlockDetails);
noButton.addEventListener("mouseenter", () => {
  hint.textContent = "Ops, essa opção não pode, tenta a outra! 💌";
  noButton.animate(
    [
      { transform: "translate(0, 0) rotate(0)" },
      { transform: "translate(9px, -5px) rotate(2deg)" },
      { transform: "translate(-7px, 4px) rotate(-2deg)" },
      { transform: "translate(0, 0) rotate(0)" },
    ],
    { duration: 330, easing: "ease-out" },
  );
});
noButton.addEventListener("focus", () => {
  hint.textContent = "Essa resposta não está disponível 😉";
});
noButton.addEventListener("click", () => {
  hint.textContent = "Só aceito um sim! 💖";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!yes.checked) {
    hint.textContent = "Primeiro, aceita o convite? 💌";
    return;
  }
  if (!form.reportValidity()) return;

  const answers = new FormData(form);
  const message = [
    `💌 Confirmação para ${INVITE.eventName}`,
    `Data: ${INVITE.eventDate}`,
    `Nome: ${answers.get("name")}`,
    `Aceitou o convite: ${answers.get("accept")}`,
    `Endereço: ${answers.get("address")}`,
    `Horário para buscar: ${answers.get("time")}`,
    `Comida: ${answers.get("food")}`,
    `Recado: ${answers.get("extra") || "—"}`,
  ].join("\n");
  const recipient = INVITE.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = recipient
    ? `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  hint.textContent = recipient
    ? "Tudo pronto! O WhatsApp abriu com sua confirmação 💖"
    : "O WhatsApp abriu com a mensagem pronta. Escolha para quem enviar 💖";
});
