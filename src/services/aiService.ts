export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const aiService = {
  /**
   * Mock implementation of an AI chat response.
   * Later, this can be replaced with a real Gemini API call.
   */
  async getChatResponse(messages: ChatMessage[]): Promise<string> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage) return "How can I help you today?";

    const text = lastMessage.content.toLowerCase();

    if (text.includes("iqama")) {
      return "Iqama renewal is an important process. Your employer usually handles the fees, but you need to ensure your medical insurance is active. I can guide you through the 'Renew Iqama' mission if you'd like.";
    }
    
    if (text.includes("job") || text.includes("work")) {
      return "Starting a new job in Saudi Arabia is exciting! The main steps involve signing your digital contract on Qiwa and completing a medical examination. Would you like me to start the 'New Job' mission for you?";
    }

    if (text.includes("family") || text.includes("wife") || text.includes("husband") || text.includes("children")) {
      return "Bringing your family requires applying for a family visa through Absher, which costs 2,000 SAR per dependent. You will also need attested marriage and degree certificates.";
    }

    if (text.includes("apartment") || text.includes("rent") || text.includes("house")) {
      return "Renting in Saudi Arabia is done through the Ejar platform. Ensure you have your Absher account ready to accept digital contracts. Do you want to see the complete checklist?";
    }

    return "I'm your Mission Saudi assistant. I can help you understand requirements, fees, and timelines for various government and life processes. What would you like to know more about?";
  }
};
