
const urlWebhook = "https://samuelsilva97.app.n8n.cloud/webhook/d6352c0b-8608-4a81-9231-84c709562ddb";
const form = document.getElementById("form");
const msg = document.getElementById("mensagem");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const dados = Object.fromEntries(new FormData(form).entries());

  try {
    const r = await fetch(urlWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });

    if (!r.ok) throw new Error("Erro no envio");

    const json = await r.json();

    msg.textContent = json.mensagem || "Enviado com sucesso!";
    msg.style.color = "green";

    form.reset();
    } catch (error) {
        msg.textContent = "Não foi possível enviar";
        msg.style.color = "crimson";
        console.error(error);
  }
});

      /* 
            <form action="click" method="get" id="form">
         <label>Nome <input type="text" name="nome" id="nome" required ></label>
         <label>Email <input type="text" id="email" name="email" required ></label>
         <label>Mensagem: <textarea type="text" name="texto" id="mensagem" ></textarea></label>
        <button type="submit" class="botao">Enviar</button>
        <p id="mensagem">clique no botão para enviar o formulario</p>
      </form>
      
      */