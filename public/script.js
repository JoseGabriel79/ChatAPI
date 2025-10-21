async function enviarPergunta() {
  const pergunta = document.getElementById("pergunta").value;
  const respostaDiv = document.getElementById("resposta");

  respostaDiv.innerHTML = "Carregando...";

  try {
    const res = await fetch("http://localhost:3000/perguntar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pergunta }),
    });

    const data = await res.json();
    respostaDiv.innerHTML = data.resposta;
  } catch (err) {
    respostaDiv.innerHTML = "Erro ao buscar resposta.";
    console.error(err);
  }
}


