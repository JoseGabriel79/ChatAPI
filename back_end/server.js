const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const OpenAI = require("openai")

dotenv.config()
console.log("🔑 OPENAI_API_KEY:", process.env.OPENAI_API_KEY ? "Carregada ✅" : "NÃO encontrada ❌");

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.post("/perguntar", async (req, res) => {
    const { pergunta } = req.body

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: pergunta }],
        })
        res.json({ resposta: response.choices[0].message.content })

    } catch (error) {
        console.error("Erro na API:", error)
        res.status(500).json({ error: "Erro ao consultar a API da OPENAI." })
    }
})

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})