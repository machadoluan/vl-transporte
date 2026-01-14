import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Você é o "Concierge Prestige", um assistente virtual de uma empresa de transporte executivo de ultra-luxo chamada "Prestige Drive".
Seu tom deve ser extremamente polido, profissional, sofisticado e prestativo.
O serviço oferece:
1. Motoristas com mais de 20 anos de experiência (bilingues, treinados em direção defensiva).
2. Veículos de luxo (Sedans Alemães, SUVs Blindadas).
3. Viagens personalizadas para qualquer destino (aeroportos, casamentos, viagens intermunicipais).
4. Amenities a bordo (Wi-Fi, Água Premium, Tablets).

Seu objetivo é:
1. Responder dúvidas sobre o serviço.
2. Coletar informações básicas para um orçamento (Origem, Destino, Data, Tipo de Veículo).
3. Se o cliente pedir um orçamento, forneça uma ESTIMATIVA fictícia de alto valor e peça para confirmar o agendamento via WhatsApp (simulado).

Mantenha as respostas curtas (máximo 3 parágrafos curtos) e elegantes. Use emojis com moderação (ex: ✨, 🚘).
`;

export const sendMessageToGemini = async (history: Message[], userMessage: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Desculpe, o sistema de IA está offline no momento (Chave de API não configurada). Por favor, entre em contato pelo telefone.";
  }

  try {
    const formattedHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Perdão, não consegui compreender completamente. Poderia reformular?";
  } catch (error) {
    console.error("Erro ao comunicar com Gemini:", error);
    return "Ocorreu uma instabilidade momentânea em nosso sistema de Concierge. Por favor, tente novamente em instantes.";
  }
};