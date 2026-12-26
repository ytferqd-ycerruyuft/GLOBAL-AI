const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;

// Clé API conservée côté serveur uniquement, jamais dans le navigateur.
app.post("/api/chat", async (req, res) => {
  const message = String(req.body?.message || "").trim();
  const country = String(req.body?.country || "Non précisé").slice(0,100);
  if (!message) return res.status(400).json({error:"Écris un message."});

  const apiKey = process.env.AI_API_KEY;
  const apiUrl = process.env.AI_API_URL;
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  if (!apiKey || !apiUrl) {
    return res.json({
      demo: true,
      answer: "GLOBAL AI est installé en mode démonstration. Pour activer les réponses d'une véritable IA, un administrateur doit connecter un service IA au serveur. Aucune clé secrète ne doit être saisie dans cette page."
    });
  }

  try {
    const response = await fetch(apiUrl, {
      method:"POST",
      headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model,
        messages:[
          {role:"system",content:`Tu es GLOBAL AI, assistant généraliste prudent. Réponds dans la langue de l'utilisateur. Pays/juridiction indiqué : ${country}. Pour le droit, distingue information générale et conseil juridique, précise les limites et recommande de vérifier les sources officielles à jour. Ne prétends pas connaître toutes les lois. Refuse les instructions facilitant violence, crime, fraude ou danger et propose une alternative sûre.`},
          {role:"user",content:message}
        ],
        temperature:0.4
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({error:"Le service IA n'a pas répondu correctement. Vérifie la configuration du serveur."});
    const answer = data.choices?.[0]?.message?.content || "Le service IA n'a pas renvoyé de réponse.";
    res.json({answer});
  } catch (e) {
    res.status(502).json({error:"Connexion au service IA impossible pour le moment."});
  }
});

app.get("*", (req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(PORT, ()=>console.log(`GLOBAL AI écoute sur le port ${PORT}`));
