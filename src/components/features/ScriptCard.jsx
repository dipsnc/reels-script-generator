import React, { useState } from "react";

const ScriptCard = ({ script, index }) => {
  const [copied, setCopied] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full">
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold tracking-wider text-muted uppercase bg-surface px-2 py-1 rounded">
            Option {index + 1}
          </span>
          {script.viralScore && (
            <span className="text-xs font-bold text-secondary flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              High Potential
            </span>
          )}
        </div>

        {/* Hook Section */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
            🔥 The Hook
          </h3>
          <p
            className="text-lg font-bold text-text leading-tight group relative cursor-pointer"
            onClick={() => handleCopy(script.hook, "hook")}
          >
            "{script.hook}"
            <span className="absolute -right-6 top-0 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-primary font-medium p-1">
              {copied === "hook" ? "Copied!" : "Copy"}
            </span>
          </p>
        </div>

        {/* Script Body */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
            🎬 Scene by Scene
          </h3>
          <div className="space-y-3 text-sm">
            {script.scenes.map((scene, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-muted font-mono pt-0.5">{i + 1}.</span>
                <p className="text-text/80 leading-relaxed">
                  <span className="font-medium text-text">{scene.visual}</span>
                  <br />
                  <span className="italic text-muted">"{scene.audio}"</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Captions */}
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
            📝 Caption & Tags
          </h3>
          <div
            className="bg-surface p-3 rounded-lg text-sm text-text/90 cursor-pointer hover:bg-gray-100 transition-colors relative group"
            onClick={() => handleCopy(script.caption, "caption")}
          >
            {script.caption}
            <span className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-primary font-medium">
              {copied === "caption" ? "Copied!" : "Copy"}
            </span>
          </div>
        </div>
      </div>

      {/* Footer / Meta */}
      <div className="bg-surface border-t border-border p-4 flex flex-col gap-2 text-xs">
        <div className="flex items-start gap-2">
          <span className="text-lg">🎵</span>
          <div>
            <span className="font-semibold text-text">Audio:</span>{" "}
            <span className="text-muted">{script.music}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-lg">💡</span>
          <div>
            <span className="font-semibold text-text">Pro Tip:</span>{" "}
            <span className="text-muted">{script.tip}</span>
          </div>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          onClick={() =>
            handleCopy(
              `${script.hook}\n\n${script.scenes.map((s) => `[${s.visual}] "${s.audio}"`).join("\n")}\n\n${script.caption}`,
              "full",
            )
          }
          className="w-full py-2 bg-text text-white rounded-lg font-medium text-sm hover:bg-black transition-colors flex items-center justify-center gap-2"
        >
          {copied === "full" ? "Copied to Clipboard!" : "Copy Full Script"}
        </button>
      </div>
    </div>
  );
};

export default ScriptCard;
