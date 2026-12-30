import { json } from '../_shared/auth.ts';
import { aiFunction } from '../_shared/aiGuard.ts';
import { redactorFor } from '../_shared/redact.ts';

const MAX_TEXT = 1000;

// High-quality French female voice (ElevenLabs built-in)
const DEFAULT_VOICE_ID = 'ThT5KcBeYPX3keUQqHPh'; // Sarah — natural French-compatible voice
const ALLOWED_VOICES = new Set([DEFAULT_VOICE_ID]); // frontend sends no voice_id
const ELEVENLABS_API = 'https://api.elevenlabs.io/v1/text-to-speech';

Deno.serve(aiFunction({ kind: 'tts', perDay: 200, maxBytes: 8_000 }, async ({ body, userId, admin, cors, consume }) => {
  const apiKey = Deno.env.get('ELEVENLABS_API_KEY');
  if (!apiKey) return json({ error: 'ElevenLabs not configured' }, 503, cors);

  const { text, voice_id = DEFAULT_VOICE_ID } = body;
  if (typeof text !== 'string' || !text.trim() || text.length > MAX_TEXT) return json({ error: 'Invalid text' }, 400, cors);
  if (typeof voice_id !== 'string' || !ALLOWED_VOICES.has(voice_id)) return json({ error: 'Invalid voice' }, 400, cors);

  // Un texte réduit au seul prénom n'a plus rien à lire.
  const spoken = (await redactorFor(admin, userId)).strip(text);
  if (!spoken) return json({ error: 'Invalid text' }, 400, cors);

  const refused = await consume();
  if (refused) return refused;

  const res = await fetch(`${ELEVENLABS_API}/${voice_id}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg',
    },
    body: JSON.stringify({
      text: spoken,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        // Lower stability + higher style = more natural prosodic variation
        // (less flat/monotone "AI voice"); ElevenLabs' own guidance is that
        // stability near 1.0 sounds robotic, while ~0.35-0.45 keeps speech
        // coherent but expressive.
        stability: 0.4,
        similarity_boost: 0.85,
        style: 0.45,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    console.error('[tts-elevenlabs] API error:', res.status, await res.text());
    return json({ error: 'ElevenLabs API error' }, 502, cors);
  }

  // Return audio directly
  return new Response(await res.arrayBuffer(), {
    headers: {
      ...cors,
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'private, max-age=3600',
    },
  });
}));
