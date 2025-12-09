async function getAIResponse(userMessage) {
  const apiKey = 'YOUR_API_KEY_HERE';
  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are an educational AI assistant...'
        },
        {
          role: 'user',
          content: userMessage
        }
      ]
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}