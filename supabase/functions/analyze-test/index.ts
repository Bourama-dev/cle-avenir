
import { corsHeaders } from "./cors.ts";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { answers, profile, type } = await req.json();
    const apiKey = Deno.env.get("OPENAI_API_KEY");

    if (!apiKey) {
      throw new Error("OpenAI API Key missing");
    }

    let systemPrompt = "Tu es un expert en orientation professionnelle.";
    let userPrompt = "";

    if (type === 'enhance_match') {
      const { jobTitle, jobDesc, userTraits } = answers;
      systemPrompt += " Ton but est d'expliquer pourquoi un métier correspond au profil d'un utilisateur.";
      userPrompt = `
        Métier: ${jobTitle} (${jobDesc})
        Traits utilisateur: ${JSON.stringify(userTraits)}
        
        Génère 3 points courts (max 1 phrase chacun) expliquant pourquoi c'est un bon match. 
        Sois encourageant et précis. Réponds en JSON: { "points": ["point 1", "point 2", "point 3"] }
      `;
    } else {
      // General analysis
      systemPrompt += " Analyse les réponses au test d'orientation pour déduire le profil psychologique.";
      userPrompt = `
        Réponses ou Vecteur: ${JSON.stringify(answers)}
        Profil: ${JSON.stringify(profile || {})}
        
        Génère une analyse concise :
        1. "superpower": La plus grande force (ex: Créativité débridée).
        2. "blindspot": Un point de vigilance.
        3. "advice": Un conseil pour la carrière.
        
        Réponds en JSON uniquement : { "superpower": "...", "blindspot": "...", "advice": "..." }
      `;
    }

    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        // temperature is only accepted on this model with reasoning off.
        reasoning_effort: "none",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
        const txt = await response.text();
        throw new Error(`OpenAI Error: ${txt}`);
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
