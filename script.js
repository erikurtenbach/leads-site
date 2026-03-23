const form = document.getElementById("leadForm");
const statusMessage = document.getElementById("statusMessage");
const submitButton = document.getElementById("submitButton");

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFL8peyBhl0MBfsGBHn6E1KsESewCGDewYhRV6c7KK7B92NG5I7Ckc-ji92LRc7vzX/exec";

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitButton.disabled = true;
  statusMessage.textContent = "Enviando...";

  const formData = new FormData();
  formData.append("name", document.getElementById("name").value.trim());
  formData.append("email", document.getElementById("email").value.trim());
  formData.append("phone", document.getElementById("phone").value.trim());
  formData.append("company", document.getElementById("company").value.trim());
  formData.append("message", document.getElementById("message").value.trim());

  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: formData
    });

    const text = await response.text();
    console.log("Resposta bruta:", text);

    let result;
    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("A resposta não veio em JSON.");
    }

    if (result.success) {
      statusMessage.textContent = "Lead enviado com sucesso!";
      form.reset();
    } else {
      statusMessage.textContent = "Erro ao salvar lead.";
      console.error(result);
    }

  } catch (error) {
    statusMessage.textContent = "Erro ao enviar. Veja o console.";
    console.error("Erro no envio:", error);
  } finally {
    submitButton.disabled = false;
  }
});