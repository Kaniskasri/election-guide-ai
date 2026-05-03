import { useState } from 'react';
import { buildSystemPrompt } from '../utils/prompts';
import { useAppContext } from '../context/AppContext';

export const useGemini = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { state } = useAppContext();

  const getMockResponse = (userQuery) => {
    const query = userQuery.toLowerCase();
    
    if (query.includes('register')) {
      return "To register to vote, you typically need to visit your National Voter Service Portal (like NVSP in India) or your state's election website. You will need an ID and proof of residence to fill out the registration form (e.g., Form 6 in India).";
    }
    if (query.includes('evm') || query.includes('machine') || query.includes('vvpat')) {
      return "An EVM (Electronic Voting Machine) is a secure device used to record votes. It consists of a Control Unit and a Balloting Unit. Most modern systems also use a VVPAT (Voter Verifiable Paper Audit Trail) so you can see a paper slip confirming your choice.";
    }
    if (query.includes('count') || query.includes('result')) {
      return "Votes are counted at designated secure centers. Each machine is unsealed in front of election officials and party representatives. the results are then uploaded to the official election commission website in real-time.";
    }
    if (query.includes('eligible') || query.includes('age')) {
      return "To be eligible to vote in most democracies, you must be a citizen of the country and at least 18 years old. You must also not be disqualified by any law currently in force.";
    }
    if (query.includes('id') || query.includes('card') || query.includes('epic')) {
      return "You need a valid photo ID to vote. While a Voter ID (EPIC card) is preferred, many countries allow alternatives like a Passport, Driving License, or Aadhaar card (in India).";
    }
    
    return "I am currently in Offline Mode. I can help with basic questions about registration, EVMs, eligibility, and counting. For more complex AI analysis, please provide a valid Gemini API key!";
  };

  const callGemini = async (messages) => {
    setIsLoading(true);
    const lastUserMessage = messages[messages.length - 1]?.content || "";

    // If API key is missing, use the Mock Fallback
    if (!import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY.includes('your_')) {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate thinking
      setIsLoading(false);
      return getMockResponse(lastUserMessage);
    }

    try {
      const systemPrompt = buildSystemPrompt(
        state.mode || 'standard', 
        state.language || 'en', 
        state.country || 'india'
      );

      const formattedMessages = messages
        .map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));
      
      while (formattedMessages.length > 0 && formattedMessages[0].role !== 'user') {
        formattedMessages.shift();
      }

      if (formattedMessages.length === 0) {
        throw new Error('No user messages to send.');
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: systemPrompt }]
            },
            contents: formattedMessages.slice(-10),
            generationConfig: { 
              temperature: 0.7, 
              maxOutputTokens: 1024,
            }
          })
        }
      );

      if (!res.ok) throw new Error('API failed');

      const data = await res.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('AI Module Error:', error);
      // Fallback if API call fails for any reason
      return getMockResponse(lastUserMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return { callGemini, isLoading };
};
