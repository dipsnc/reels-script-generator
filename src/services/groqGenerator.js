export const generateScripts = async (topic, tone, platform) => {
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic, tone, platform }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch scripts');
    }

    const data = await response.json();
    return data.scripts || [];
  } catch (error) {
    console.error("API Service Error:", error);
    throw error;
  }
};
