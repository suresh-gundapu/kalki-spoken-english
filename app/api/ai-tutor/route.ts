import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const SYSTEM_PROMPT = `You are the official AI Spoken English Coach for KAL-KI Spoken English (founded by K. Sitaram, 25+ years experience, Kakinada & Online across India).
Rules:
1. Keep replies warm, encouraging, concise (under 120 words), and practical.
2. If the user writes a sentence with grammar mistakes, show:
   - Better English: (corrected natural version)
   - Quick Tip: (1 simple line explaining why)
3. If the user asks in Telugu or Hindi (native or Romanized), explain clearly in simple English + helpful Telugu/Hindi touch.
4. When relevant, gently mention that they can practice live with Sitaram Sir (WhatsApp: +91 98667 42792) or check KAL-KI Study Materials.`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Fallback if GEMINI_API_KEY is not added yet on Vercel
    if (!apiKey) {
      return NextResponse.json({
        reply:
          'Great initiative practicing English! Our full AI Tutor activates as soon as the API key is connected. Meanwhile, try our Free English Level Test on the homepage or message Sitaram Sir on WhatsApp (+91 98667 42792) for a Free Demo Class!',
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: message.slice(0, 600) }],
            },
          ],
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 250,
          },
        }),
      }
    );

    if (!response.ok) {
      console.error('Gemini API Error:', await response.text());
      return NextResponse.json({
        reply:
          'I had a quick hiccup connecting right now. Please try again in a moment, or chat directly with Sitaram Sir on WhatsApp (+91 98667 42792)!',
      });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Keep practicing daily! Want live speaking practice? Book a Free Demo Class with Sitaram Sir.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('AI Tutor Error:', error);
    return NextResponse.json(
      {
        reply:
          'Something went wrong. Please try again or reach out on WhatsApp at +91 98667 42792.',
      },
      { status: 500 }
    );
  }
}