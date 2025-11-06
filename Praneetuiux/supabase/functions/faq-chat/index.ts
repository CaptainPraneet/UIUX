import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, context } = await req.json();
    console.log('FAQ Chat request:', { message, context });

    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openAIApiKey) {
      throw new Error('OPENAI_API_KEY is not set');
    }

    // Create a comprehensive system prompt for LeetLogbook FAQ
    const systemPrompt = `You are a helpful AI assistant for LeetLogbook, a platform that helps developers track their LeetCode progress and improve their coding skills.

LeetLogbook Features:
- Smart problem tracking and categorization
- Progress analytics and insights
- Daily reminder emails to stay consistent
- Difficulty analysis (Easy, Medium, Hard)
- Category-based organization (Arrays, Trees, Dynamic Programming, etc.)
- Notes and solution tracking
- Mobile responsive design
- Free forever with no hidden fees

Common User Questions:
- How to add problems and track progress
- Understanding difficulty levels and categories
- Setting up daily reminders
- Viewing analytics and insights
- Managing user profiles and settings
- Technical issues and troubleshooting

Guidelines:
- Be friendly, helpful, and concise
- Focus on LeetLogbook-specific features and benefits
- Provide actionable advice for coding practice
- If asked about features not in LeetLogbook, politely redirect to what the platform offers
- Encourage consistent practice and goal-setting
- Always maintain a positive, encouraging tone

Answer the user's question about LeetLogbook clearly and helpfully.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-5-2025-08-07',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_completion_tokens: 1000,
        stream: false
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenAI API error:', errorData);
      throw new Error(`OpenAI API error: ${response.status} ${errorData}`);
    }

    const data = await response.json();
    console.log('OpenAI response:', data);
    
    const assistantMessage = data.choices[0].message.content;

    return new Response(JSON.stringify({ 
      message: assistantMessage,
      success: true 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in faq-chat function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      success: false 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});