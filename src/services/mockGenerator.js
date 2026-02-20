export const generateScripts = async (topic, tone, platform) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const templates = [
    {
      hook: "Stop doing THIS if you want to fix your skin barrier 🛑",
      scenes: [
        { visual: "Close up of applying product aggressively", audio: "If you're scrubbing your face like this..." },
        { visual: "Cut to gentle application", audio: "You need to switch to this technique immediately." },
        { visual: "Product shot", audio: "This ingredient is the game changer nobody talks about." }
      ],
      caption: `Your skin barrier is crying for help 😭 fix it with this simple tweak. #skincaretips #glowup #${tone}`,
      music: "Trending Low-fi Beat",
      tip: "Show the 'before' state in the first 0.5 seconds to hook attention.",
      viralScore: true
    },
    {
      hook: "I tried the viral ${topic} hack so you don't have to...",
      scenes: [
        { visual: "Looking skepticism at camera", audio: "Everyone says this works, but does it really?" },
        { visual: "Time lapse of the process", audio: "I tested it for 7 days straight." },
        { visual: "Shocked face result", audio: "And the results were honestly shocking." }
      ],
      caption: `Is it worth the hype? 🤔 Wait for the results at the end! #${topic.replace(/\s+/g, '')} #mythbuster #${platform}`,
      music: "Suspenseful build-up",
      tip: "Cut the silence between sentences to keep the pace fast.",
      viralScore: false
    },
    {
      hook: "3 signs you are actually ${topic} (and didn't know it)",
      scenes: [
        { visual: "Pointing to text overlay 1", audio: "Number one: You constantly feel like this..." },
        { visual: "Pointing to text overlay 2", audio: "Number two: You catch yourself doing this..." },
        { visual: "Close up whisper", audio: "And number three is the most common one." }
      ],
      caption: `How many are you guilty of? 👇 comment below! #${tone} #relatable #fyp`,
      music: "Upbeat Pop Instrumental",
      tip: "Ask a question in the caption to boost engagement comments.",
      viralScore: true
    }
  ];

  // Simple customization based on inputs to make it feel dynamic
  return templates.map(t => ({
    ...t,
    hook: t.hook.replace('${topic}', topic),
    caption: t.caption.replace('${topic}', topic).replace('${tone}', tone.toLowerCase()).replace('${platform}', platform.toLowerCase())
  }));
};
