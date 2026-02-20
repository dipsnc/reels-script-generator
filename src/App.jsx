import React, { useState } from "react";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import Pill from "./components/ui/Pill";
import ScriptCard from "./components/features/ScriptCard";
import { generateScripts } from "./services/groqGenerator";

const App = () => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("");
  const [platform, setPlatform] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [scripts, setScripts] = useState([]);
  const [loadingText, setLoadingText] = useState("Cooking viral content...");

  const tones = [
    "Motivational",
    "Humorous",
    "Educational",
    "Emotional",
    "Controversial",
  ];
  const platforms = ["Instagram", "TikTok", "YouTube Shorts"];

  const loadingMessages = [
    "Cooking viral content...",
    "Consulting the algorithm gods...",
    "Analyzing trending hooks...",
    "Adding a pinch of spice...",
  ];

  const handleGenerate = async () => {
    if (!topic || !tone || !platform) return;

    setIsLoading(true);
    setScripts([]);

    // Cycle loading messages for fun
    let msgIndex = 0;
    const interval = setInterval(() => {
      setLoadingText(loadingMessages[msgIndex]);
      msgIndex = (msgIndex + 1) % loadingMessages.length;
    }, 800);

    try {
      const results = await generateScripts(topic, tone, platform);
      setScripts(results);
    } catch (error) {
      console.error("Failed to generate scripts", error);
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  const reset = () => {
    setScripts([]);
    setTopic("");
    setTone("");
    setPlatform("");
  };

  return (
    <div className="min-h-screen bg-bg text-text font-sans selection:bg-primary/20 flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-4 border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={reset}
          >
            <span className="text-2xl">🎬</span>
            <h1 className="text-xl font-bold tracking-tight text-text">
              ViralScript<span className="text-primary">.ai</span>
            </h1>
          </div>
          {scripts.length > 0 && (
            <Button
              variant="ghost"
              className="text-sm px-3 py-1.5 h-auto"
              onClick={reset}
            >
              New Script
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-12 flex flex-col items-center">
        {/* Landing / Input Section */}
        {scripts.length === 0 ? (
          <div className="w-full max-w-2xl text-center space-y-10 animate-fade-in-up">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.1]">
                Turn any{" "}
                <span className="text-muted decoration-wavy underline decoration-muted/30">
                  boring
                </span>{" "}
                topic <br />
                into a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  viral reel
                </span>
                .
              </h2>
              <p className="text-xl text-muted max-w-lg mx-auto">
                Stop staring at a blank screen. Get 3 viral-ready scripts in
                seconds.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-border shadow-xl shadow-primary/5 space-y-8 text-left">
              {/* 1. Topic */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-text uppercase tracking-wider ml-1">
                  1. What's your topic?
                </label>
                <Input
                  placeholder="e.g. waiting for OTP, skincare mistakes..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="text-lg"
                  autoFocus
                />
              </div>

              {/* 2. Tone */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-text uppercase tracking-wider ml-1">
                  2. Pick a tone
                </label>
                <div className="flex flex-wrap gap-3">
                  {tones.map((t) => (
                    <Pill
                      key={t}
                      isSelected={tone === t}
                      onClick={() => setTone(t)}
                    >
                      {t}
                    </Pill>
                  ))}
                </div>
              </div>

              {/* 3. Platform */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-text uppercase tracking-wider ml-1">
                  3. Platform
                </label>
                <div className="flex flex-wrap gap-3">
                  {platforms.map((p) => (
                    <Pill
                      key={p}
                      isSelected={platform === p}
                      onClick={() => setPlatform(p)}
                    >
                      {p}
                    </Pill>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4">
                <Button
                  className="w-full text-lg py-4 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40"
                  onClick={handleGenerate}
                  isLoading={isLoading}
                  loadingText={loadingText}
                  disabled={!topic || !tone || !platform}
                >
                  Generate Viral Scripts 🚀
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="w-full space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">
                Here are your viral scripts! 🔥
              </h2>
              <p className="text-muted">
                Topic: <span className="text-text font-medium">{topic}</span> •
                Tone: <span className="text-text font-medium">{tone}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {scripts.map((script, idx) => (
                <div key={idx} className="h-full">
                  <ScriptCard script={script} index={idx} />
                </div>
              ))}
            </div>

            <div className="text-center pt-8 pb-12">
              <p className="text-muted mb-4">Not satisfied?</p>
              <Button
                variant="outline"
                onClick={handleGenerate}
                isLoading={isLoading}
              >
                🔄 Regenerate Variations
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
