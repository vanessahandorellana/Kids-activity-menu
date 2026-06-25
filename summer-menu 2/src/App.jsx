import { useState } from "react";

const CATEGORIES = {
  art: {
    label: "Art Studio", emoji: "🎨", color: "#FF6B6B", light: "#FFF0F0",
    activities: [
      { id: "a1", name: "Drawing", emoji: "✏️" },
      { id: "a2", name: "Watercolors", emoji: "🖌️" },
      { id: "a3", name: "Beads", emoji: "📿" },
      { id: "a4", name: "Sewing", emoji: "🧵" },
      { id: "a5", name: "Air Dry Clay", emoji: "🏺" },
      { id: "a6", name: "Origami", emoji: "🦢" },
      { id: "a7", name: "Paint by Stickers", emoji: "🌟" },
      { id: "a8", name: "Free Color", emoji: "🖍️" },
      { id: "a9", name: "Write a Comic", emoji: "💬" },
      { id: "a10", name: "Short Story", emoji: "📖" },
      { id: "a11", name: "Decorate Boxes", emoji: "📦" },
      { id: "a12", name: "Paper Airplanes", emoji: "✈️" },
      { id: "a13", name: "Slime Making", emoji: "🟢" },
    ],
  },
  build: {
    label: "Build Lab", emoji: "🔧", color: "#4ECDC4", light: "#F0FFFE",
    activities: [
      { id: "b1", name: "LEGO Free Play", emoji: "🧱" },
      { id: "b2", name: "Marble Run", emoji: "🔵" },
      { id: "b3", name: "Car Run Track", emoji: "🚗" },
      { id: "b4", name: "Color Coded Castle", emoji: "🏰" },
      { id: "b5", name: "Droid Obstacle Course", emoji: "🤖" },
      { id: "b6", name: "Fort with Boxes", emoji: "🏠" },
      { id: "b7", name: "Nugget Obstacle Course", emoji: "🟧" },
      { id: "b8", name: "DUPLO City", emoji: "🌆" },
      { id: "b9", name: "Puzzles", emoji: "🧩" },
      { id: "b10", name: "Craft Box Build", emoji: "🪄" },
      { id: "b11", name: "Gear Bot Design", emoji: "⚙️" },
    ],
  },
  quiet: {
    label: "Quiet Time", emoji: "📖", color: "#818CF8", light: "#F5F3FF",
    activities: [
      { id: "q1", name: "Independent Reading", emoji: "📚" },
      { id: "q2", name: "Audiobook", emoji: "🎧" },
      { id: "q3", name: "Calm Coloring", emoji: "🖍️" },
      { id: "q4", name: "Journaling", emoji: "✏️" },
      { id: "q5", name: "Nugget Lounge", emoji: "🛋️" },
      { id: "q6", name: "Puzzle Solo", emoji: "🧩" },
      { id: "q7", name: "Sketch & Doodle", emoji: "🎨" },
      { id: "q8", name: "Comic Reading", emoji: "💬" },
      { id: "q9", name: "Sticker Book", emoji: "⭐" },
      { id: "q10", name: "Cosmic Kids Yoga", emoji: "🧘" },
    ],
  },
  games: {
    label: "Game Table", emoji: "🎲", color: "#A78BFA", light: "#F5F0FF",
    activities: [
      { id: "g1", name: "Chess", emoji: "♟️" },
      { id: "g2", name: "Monopoly", emoji: "🎩" },
      { id: "g3", name: "Rummikub", emoji: "🔢" },
      { id: "g4", name: "Clue", emoji: "🔍" },
      { id: "g5", name: "Earthquake Build", emoji: "🏗️" },
      { id: "g6", name: "Chutes & Ladders", emoji: "🐍" },
      { id: "g7", name: "Hungry Hungry Hippos", emoji: "🦛" },
      { id: "g8", name: "Connect Four", emoji: "🔴" },
      { id: "g9", name: "Bingo", emoji: "🎱" },
      { id: "g10", name: "Memory", emoji: "🃏" },
      { id: "g11", name: "I Found It", emoji: "🔎" },
    ],
  },
  outdoor: {
    label: "Outside Time", emoji: "🌿", color: "#34D399", light: "#F0FFF8",
    activities: [
      { id: "o1", name: "Bounce House", emoji: "🏠" },
      { id: "o2", name: "Water Slide", emoji: "💧" },
      { id: "o3", name: "Slip n Slide", emoji: "🌊" },
      { id: "o4", name: "Foam Airplanes", emoji: "✈️" },
      { id: "o5", name: "Slingshot Launchers", emoji: "🎯" },
      { id: "o6", name: "Baseball", emoji: "⚾" },
      { id: "o7", name: "Soccer", emoji: "⚽" },
      { id: "o8", name: "Swings", emoji: "🌀" },
      { id: "o9", name: "Scavenger Hunt", emoji: "🐛" },
      { id: "o10", name: "Sidewalk Chalk", emoji: "🖍️" },
      { id: "o11", name: "Climb Trees", emoji: "🌳" },
      { id: "o12", name: "Biking", emoji: "🚲" },
      { id: "o13", name: "Scooter", emoji: "🛴" },
    ],
  },
  screen: {
    label: "Screen Snack", emoji: "📱", color: "#F59E0B", light: "#FFFBF0",
    activities: [
      { id: "s1", name: "Pixicade Build", emoji: "🎮" },
      { id: "s2", name: "Video Call with Grandma", emoji: "👵" },
      { id: "s3", name: "Nex Playground", emoji: "🕹️" },
      { id: "s4", name: "Drawing Tutorials", emoji: "🎬" },
      { id: "s5", name: "Prodigy Math", emoji: "🧮" },
    ],
  },
  free: {
    label: "Free Play", emoji: "🌈", color: "#FB923C", light: "#FFF7F0",
    activities: [],
  },
};

const BADGES = {
  art: { label: "Creative Chef", emoji: "🎨" },
  build: { label: "Master Builder", emoji: "🔧" },
  quiet: { label: "Calm Explorer", emoji: "📖" },
  games: { label: "Game Champion", emoji: "🎲" },
  outdoor: { label: "Outdoor Explorer", emoji: "🌿" },
  screen: { label: "Tech Taster", emoji: "📱" },
  free: { label: "Free Spirit", emoji: "🌈" },
};

const COMPLETION_MESSAGES = [
  "You crushed it! 🎉",
  "Nailed it! ⚡",
  "That's what we're talking about! 🙌",
  "Block complete — legends! 🏆",
  "Done and DONE! 🔥",
];

const DEFAULT_BLOCKS = [
  { id: "block1", category: "art",     duration: 45, label: "Morning Create", blockType: "pick" },
  { id: "block2", category: "outdoor", duration: 45, label: "Outside #1",     blockType: "pick" },
  { id: "block3", category: "build",   duration: 45, label: "Build Lab",      blockType: "pick" },
  { id: "block4", category: "quiet",   duration: 30, label: "Quiet Time",     blockType: "pick" },
  { id: "block5", category: "games",   duration: 45, label: "Game Time",      blockType: "pick" },
  { id: "block6", category: "screen",  duration: 30, label: "Screen Snack",   blockType: "pick" },
  { id: "block7", category: "outdoor", duration: 45, label: "Outside #2",     blockType: "pick" },
  { id: "block8", category: "free",    duration: 60, label: "Free Play",      blockType: "free" },
];

const EMOJI_OPTIONS = ["⭐","🎯","🏅","🌺","🦋","🐉","🎪","🏄","🌊","🎸","🧁","🦄","🚀","🌙","🎭","🦊","🐧","🍕"];

function ActivityCard({ activity, selected, onSelect, big }) {
  return (
    <button onClick={() => onSelect(activity)} style={{
      background: selected ? "#1a1a2e" : "white",
      color: selected ? "white" : "#1a1a2e",
      border: selected ? "2px solid #1a1a2e" : "2px solid #e5e7eb",
      borderRadius: 16, padding: big ? "16px 12px" : "10px 8px",
      cursor: "pointer", display: "flex", flexDirection: "column",
      alignItems: "center", gap: 6, transition: "all 0.15s",
      transform: selected ? "scale(1.05)" : "scale(1)",
      fontFamily: "'Nunito', sans-serif", minWidth: big ? 90 : 70,
    }}>
      <span style={{ fontSize: big ? 32 : 22 }}>{activity.emoji}</span>
      <span style={{ fontSize: big ? 13 : 11, fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>{activity.name}</span>
    </button>
  );
}

function Confetti({ show }) {
  if (!show) return null;
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    color: ["#FF6B6B","#4ECDC4","#A78BFA","#34D399","#F59E0B","#818CF8"][i % 6],
    delay: `${Math.random() * 0.4}s`,
    size: Math.random() * 10 + 8,
  }));
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 100 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: p.left, top: "-10px",
          width: p.size, height: p.size, borderRadius: "50%",
          background: p.color, animationDelay: p.delay,
          animation: "fall 1.2s ease-in forwards",
        }} />
      ))}
      <style>{`@keyframes fall { 0% { transform: translateY(0) rotate(0deg); opacity:1; } 100% { transform: translateY(100vh) rotate(720deg); opacity:0; } }`}</style>
    </div>
  );
}

export default function SummerPlanner() {
  const [mode, setMode] = useState("parent");
  const [blocks, setBlocks] = useState(DEFAULT_BLOCKS);
  const [picks, setPicks] = useState({});
  const [activeBlock, setActiveBlock] = useState(null);
  const [activePicker, setActivePicker] = useState(null);
  const [completedBlocks, setCompletedBlocks] = useState({});
  const [history, setHistory] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [completionMsg, setCompletionMsg] = useState("");
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [startHour, setStartHour] = useState(9);
  const [customActivities, setCustomActivities] = useState({});
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({ category: "art", name: "", emoji: "⭐" });
  const parentPassword = "mama";

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const getAllActivities = (categoryKey) => {
    const base = CATEGORIES[categoryKey]?.activities || [];
    const custom = customActivities[categoryKey] || [];
    return [...base, ...custom];
  };

  const handleAddActivity = () => {
    if (!newActivity.name.trim()) return;
    const id = `custom_${Date.now()}`;
    setCustomActivities((prev) => ({
      ...prev,
      [newActivity.category]: [...(prev[newActivity.category] || []), { id, name: newActivity.name.trim(), emoji: newActivity.emoji }],
    }));
    setNewActivity({ category: newActivity.category, name: "", emoji: "⭐" });
    setShowAddActivity(false);
  };

  const handleRemoveCustomActivity = (categoryKey, actId) => {
    setCustomActivities((prev) => ({
      ...prev,
      [categoryKey]: (prev[categoryKey] || []).filter((a) => a.id !== actId),
    }));
  };

  const getBlocksWithTimes = () => {
    let hour = startHour;
    let minute = 0;
    return blocks.map((b) => {
      const h = hour % 12 === 0 ? 12 : hour % 12;
      const ampm = hour < 12 ? "am" : "pm";
      const m = minute === 0 ? "00" : String(minute).padStart(2, "0");
      const timeStr = `${h}:${m} ${ampm}`;
      minute += b.duration;
      if (minute >= 60) { hour += Math.floor(minute / 60); minute = minute % 60; }
      return { ...b, time: timeStr };
    });
  };

  const timedBlocks = getBlocksWithTimes();
  const activeBlocks = timedBlocks.filter((b) => !b.disabled);

  const handleParentUnlock = () => {
    if (passwordInput.toLowerCase() === parentPassword) {
      setMode("parent"); setPasswordInput(""); setPasswordError(false);
    } else { setPasswordError(true); }
  };

  const handleApproveAndStart = () => {
    const first = activeBlocks[0];
    setMode("kids"); setActiveBlock(first.id);
    setActivePicker(first.blockType === "free" ? null : "oldest");
  };

  const handlePick = (blockId, kid, activity) => {
    setPicks((prev) => ({ ...prev, [blockId]: { ...(prev[blockId] || {}), [kid]: activity } }));
  };

  const triggerCelebration = (category) => {
    const msg = COMPLETION_MESSAGES[Math.floor(Math.random() * COMPLETION_MESSAGES.length)];
    setCompletionMsg(msg); setShowConfetti(true);
    const badge = BADGES[category];
    if (badge) setEarnedBadges((prev) => [...prev, badge]);
    setTimeout(() => setShowConfetti(false), 1400);
  };

  const handleCompleteBlock = (blockId) => {
    const block = activeBlocks.find(b => b.id === blockId);
    const blockPicks = picks[blockId] || {};
    if (block.blockType === "pick" && (!blockPicks.oldest || !blockPicks.youngest)) return;
    setCompletedBlocks((prev) => ({ ...prev, [blockId]: true }));
    triggerCelebration(block.category);
    setHistory((prev) => {
      const updates = {};
      if (blockPicks.oldest) updates[blockPicks.oldest.id] = new Date().toDateString();
      if (blockPicks.youngest) updates[blockPicks.youngest.id] = new Date().toDateString();
      return { ...prev, ...updates };
    });
    const idx = activeBlocks.findIndex((b) => b.id === blockId);
    if (idx < activeBlocks.length - 1) {
      const next = activeBlocks[idx + 1];
      setActiveBlock(next.id);
      setActivePicker(next.blockType === "free" ? null : "oldest");
    } else { setTimeout(() => setMode("summary"), 800); }
  };

  const handleToggleBlock = (blockId) => {
    setBlocks((prev) => prev.map((b) => (b.id === blockId ? { ...b, disabled: !b.disabled } : b)));
  };

  const handleSwapCategory = (blockId, cat) => {
    setBlocks((prev) => prev.map((b) => (b.id === blockId ? { ...b, category: cat } : b)));
  };

  const isRecentlyUsed = (activityId) => {
    const last = history[activityId];
    if (!last) return false;
    return (new Date() - new Date(last)) / (1000 * 60 * 60 * 24) < 2;
  };

  // ─── ADD ACTIVITY MODAL ───────────────────────────────────────────────────
  const AddActivityModal = () => (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      zIndex: 200, fontFamily: "'Nunito', sans-serif"
    }}>
      <div style={{
        background: "white", borderRadius: "24px 24px 0 0",
        padding: "24px 20px 32px", width: "100%", maxWidth: 480
      }}>
        <div style={{ fontWeight: 900, fontSize: 18, color: "#1a1a2e", marginBottom: 4 }}>➕ Add Activity</div>
        <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 18 }}>It'll show up in the kids' menu right away.</div>

        {/* Category picker */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Category</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {Object.entries(CATEGORIES).filter(([k]) => k !== "free").map(([key, c]) => (
              <button key={key} onClick={() => setNewActivity(a => ({ ...a, category: key }))} style={{
                background: newActivity.category === key ? "#1a1a2e" : "#f3f4f6",
                color: newActivity.category === key ? "white" : "#6b7280",
                border: "none", borderRadius: 20, padding: "6px 12px",
                fontSize: 12, fontWeight: 700, cursor: "pointer"
              }}>{c.emoji} {c.label}</button>
            ))}
          </div>
        </div>

        {/* Activity name */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Activity Name</div>
          <input
            value={newActivity.name}
            onChange={(e) => setNewActivity(a => ({ ...a, name: e.target.value }))}
            onKeyDown={(e) => e.key === "Enter" && handleAddActivity()}
            placeholder="e.g. Watercolor animals..."
            style={{
              width: "100%", padding: "12px 14px", borderRadius: 12,
              border: "2px solid #e5e7eb", fontSize: 15,
              fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", outline: "none"
            }}
          />
        </div>

        {/* Emoji picker */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Pick an Emoji</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {EMOJI_OPTIONS.map((em) => (
              <button key={em} onClick={() => setNewActivity(a => ({ ...a, emoji: em }))} style={{
                background: newActivity.emoji === em ? "#1a1a2e" : "#f3f4f6",
                border: "none", borderRadius: 10, padding: "8px 10px",
                fontSize: 20, cursor: "pointer",
                transform: newActivity.emoji === em ? "scale(1.2)" : "scale(1)",
                transition: "all 0.1s"
              }}>{em}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setShowAddActivity(false)} style={{
            flex: 1, background: "#f3f4f6", border: "none", borderRadius: 14,
            padding: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", color: "#6b7280"
          }}>Cancel</button>
          <button onClick={handleAddActivity} disabled={!newActivity.name.trim()} style={{
            flex: 2, background: newActivity.name.trim() ? "#1a1a2e" : "#e5e7eb",
            color: newActivity.name.trim() ? "white" : "#9ca3af",
            border: "none", borderRadius: 14, padding: 14,
            fontSize: 15, fontWeight: 900, cursor: newActivity.name.trim() ? "pointer" : "not-allowed"
          }}>Add to Menu ✓</button>
        </div>
      </div>
    </div>
  );

  // ─── PARENT MODE ──────────────────────────────────────────────────────────
  if (mode === "parent") {
    const totalCustom = Object.values(customActivities).flat().length;
    return (
      <div style={{ minHeight: "100vh", background: "#f8f7f4", fontFamily: "'Nunito', sans-serif" }}>
        {showAddActivity && <AddActivityModal />}
        <div style={{ maxWidth: 480, margin: "0 auto", padding: "24px 16px" }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, color: "#9ca3af", textTransform: "uppercase" }}>Head Chef Mode</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "#1a1a2e", margin: "4px 0 2px" }}>Today's Menu 🍽️</h1>
            <div style={{ fontSize: 13, color: "#6b7280" }}>{today}</div>
          </div>

          {/* Start time */}
          <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", border: "2px solid #e5e7eb" }}>
            <div style={{ fontWeight: 800, fontSize: 14, color: "#1a1a2e" }}>🕘 Day starts at</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[7,8,9,10].map(h => (
                <button key={h} onClick={() => setStartHour(h)} style={{
                  background: startHour === h ? "#1a1a2e" : "#f3f4f6",
                  color: startHour === h ? "white" : "#6b7280",
                  border: "none", borderRadius: 10, padding: "6px 12px",
                  fontSize: 13, fontWeight: 700, cursor: "pointer"
                }}>{h}am</button>
              ))}
            </div>
          </div>

          {/* Add Activity button */}
          <button onClick={() => setShowAddActivity(true)} style={{
            width: "100%", background: "white", border: "2px dashed #e5e7eb",
            borderRadius: 16, padding: "12px 16px", marginBottom: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 8, cursor: "pointer", fontFamily: "'Nunito', sans-serif"
          }}>
            <span style={{ fontSize: 20 }}>➕</span>
            <span style={{ fontWeight: 800, fontSize: 14, color: "#6b7280" }}>
              Add Activity to Menu
              {totalCustom > 0 && <span style={{ marginLeft: 8, background: "#818CF8", color: "white", borderRadius: 10, padding: "1px 8px", fontSize: 11 }}>{totalCustom} added</span>}
            </span>
          </button>

          {/* Custom activities list */}
          {totalCustom > 0 && (
            <div style={{ background: "white", border: "2px solid #e5e7eb", borderRadius: 16, padding: "12px 14px", marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Your Added Activities</div>
              {Object.entries(customActivities).map(([catKey, acts]) =>
                acts.map((act) => (
                  <div key={act.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: "1px solid #f3f4f6" }}>
                    <span style={{ fontSize: 14 }}>{act.emoji} <strong>{act.name}</strong> <span style={{ color: "#9ca3af", fontSize: 11 }}>→ {CATEGORIES[catKey]?.label}</span></span>
                    <button onClick={() => handleRemoveCustomActivity(catKey, act.id)} style={{
                      background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16, padding: "0 4px"
                    }}>×</button>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Blocks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
            {timedBlocks.map((block) => {
              const cat = CATEGORIES[block.category];
              return (
                <div key={block.id} style={{
                  background: block.disabled ? "#f3f4f6" : cat.light,
                  border: `2px solid ${block.disabled ? "#e5e7eb" : cat.color}`,
                  borderRadius: 16, padding: "12px 14px",
                  opacity: block.disabled ? 0.5 : 1, transition: "all 0.2s"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: block.disabled ? 0 : 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 20 }}>{cat.emoji}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 14, color: "#1a1a2e" }}>{block.label}</div>
                        <div style={{ fontSize: 11, color: "#6b7280" }}>{block.time} · {block.duration} min</div>
                      </div>
                    </div>
                    <button onClick={() => handleToggleBlock(block.id)} style={{
                      background: block.disabled ? "#e5e7eb" : "#1a1a2e",
                      color: block.disabled ? "#6b7280" : "white",
                      border: "none", borderRadius: 20, padding: "5px 12px",
                      fontSize: 12, fontWeight: 700, cursor: "pointer"
                    }}>{block.disabled ? "Off" : "On"}</button>
                  </div>
                  {!block.disabled && (
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {Object.entries(CATEGORIES).filter(([k]) => k !== "free").map(([key, c]) => (
                        <button key={key} onClick={() => handleSwapCategory(block.id, key)} style={{
                          background: block.category === key ? "#1a1a2e" : "white",
                          color: block.category === key ? "white" : "#6b7280",
                          border: "1.5px solid #e5e7eb", borderRadius: 20, padding: "2px 9px",
                          fontSize: 10, fontWeight: 700, cursor: "pointer"
                        }}>{c.emoji} {c.label}</button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button onClick={handleApproveAndStart} style={{
            width: "100%", background: "#1a1a2e", color: "white",
            border: "none", borderRadius: 16, padding: "18px",
            fontSize: 17, fontWeight: 900, cursor: "pointer"
          }}>✅ Approve & Start the Day</button>
        </div>
      </div>
    );
  }

  // ─── KIDS MODE ────────────────────────────────────────────────────────────
  if (mode === "kids") {
    const currentBlock = activeBlocks.find((b) => b.id === activeBlock);
    const cat = currentBlock ? CATEGORIES[currentBlock.category] : null;
    const blockPicks = picks[activeBlock] || {};
    const isFree = currentBlock?.blockType === "free";
    const bothPicked = isFree || (blockPicks.oldest && blockPicks.youngest);

    return (
      <div style={{ minHeight: "100vh", background: cat?.light || "#f8f7f4", fontFamily: "'Nunito', sans-serif" }}>
        <Confetti show={showConfetti} />
        <div style={{ maxWidth: 480, margin: "0 auto", padding: "20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#9ca3af", letterSpacing: 2, textTransform: "uppercase" }}>Now Up</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#1a1a2e" }}>{cat?.emoji} {currentBlock?.label}</div>
              <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 700 }}>🕐 {currentBlock?.time} · {currentBlock?.duration} min</div>
            </div>
            {completionMsg && showConfetti && (
              <div style={{ background: cat?.color, color: "white", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 800, maxWidth: 120, textAlign: "center" }}>{completionMsg}</div>
            )}
          </div>

          <div style={{ display: "flex", gap: 5, marginBottom: 18 }}>
            {activeBlocks.map((b) => {
              const c = CATEGORIES[b.category];
              return <div key={b.id} style={{ flex: 1, height: 7, borderRadius: 4, background: completedBlocks[b.id] ? "#1a1a2e" : b.id === activeBlock ? c.color : "#e5e7eb", transition: "background 0.3s" }} />;
            })}
          </div>

          {earnedBadges.length > 0 && (
            <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
              {earnedBadges.map((b, i) => (
                <div key={i} style={{ background: "white", border: "2px solid #e5e7eb", borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 800, color: "#1a1a2e" }}>{b.emoji} {b.label}</div>
              ))}
            </div>
          )}

          {isFree ? (
            <div style={{ background: "white", borderRadius: 20, padding: "28px 20px", textAlign: "center", border: "2px solid #FB923C", marginBottom: 16 }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🌈</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#1a1a2e", marginBottom: 6 }}>Free Play Time!</div>
              <div style={{ fontSize: 14, color: "#6b7280" }}>No picking. No rules. Just go play however you want.</div>
            </div>
          ) : (
            ["oldest", "youngest"].map((kid) => {
              const isActive = activePicker === kid;
              const picked = blockPicks[kid];
              const kidLabel = kid === "oldest" ? "🧒 Big bro picks" : "👦 Little bro picks";
              const allActs = getAllActivities(currentBlock.category);
              return (
                <div key={kid} style={{ background: "white", borderRadius: 20, border: `2px solid ${isActive ? cat?.color : "#e5e7eb"}`, padding: "14px", marginBottom: 12, transition: "all 0.2s" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: isActive ? 12 : 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "#1a1a2e" }}>
                      {kidLabel}
                      {picked && <span style={{ marginLeft: 8, fontSize: 12, color: cat?.color }}>✓ {picked.emoji} {picked.name}</span>}
                    </div>
                    {!isActive && (
                      <button onClick={() => setActivePicker(kid)} style={{ background: "#f3f4f6", border: "none", borderRadius: 12, padding: "5px 11px", fontSize: 11, fontWeight: 700, cursor: "pointer", color: "#6b7280" }}>Change</button>
                    )}
                  </div>
                  {isActive && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                      {allActs.map((act) => (
                        <div key={act.id} style={{ position: "relative" }}>
                          <ActivityCard
                            activity={act}
                            selected={blockPicks[kid]?.id === act.id}
                            onSelect={(a) => {
                              handlePick(activeBlock, kid, a);
                              if (kid === "oldest") setActivePicker("youngest");
                              else setActivePicker(null);
                            }}
                            big={kid === "youngest"}
                          />
                          {isRecentlyUsed(act.id) && (
                            <div style={{ position: "absolute", top: -4, right: -4, background: "#f59e0b", color: "white", borderRadius: 7, fontSize: 8, fontWeight: 800, padding: "1px 4px" }}>RECENT</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}

          <button onClick={() => handleCompleteBlock(activeBlock)} disabled={!bothPicked} style={{
            width: "100%", background: bothPicked ? cat?.color : "#e5e7eb",
            color: bothPicked ? "white" : "#9ca3af", border: "none", borderRadius: 16,
            padding: "18px", fontSize: 16, fontWeight: 900,
            cursor: bothPicked ? "pointer" : "not-allowed", transition: "all 0.2s", marginBottom: 10
          }}>
            {bothPicked ? (isFree ? "✅ We're done playing!" : "✅ Let's do it!") : "Both need to pick first"}
          </button>

          <div style={{ textAlign: "center" }}>
            <button onClick={() => setMode("unlock")} style={{ background: "none", border: "none", color: "#9ca3af", fontSize: 11, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>🔒 Parent menu</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── UNLOCK ──────────────────────────────────────────────────────────────
  if (mode === "unlock") {
    return (
      <div style={{ minHeight: "100vh", background: "#1a1a2e", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Nunito', sans-serif" }}>
        <div style={{ background: "white", borderRadius: 24, padding: 32, width: 300, textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🔒</div>
          <h2 style={{ margin: "0 0 4px", fontSize: 20, color: "#1a1a2e" }}>Parent Menu</h2>
          <p style={{ color: "#6b7280", fontSize: 13, margin: "0 0 18px" }}>Enter the secret word</p>
          <input type="password" value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleParentUnlock()}
            placeholder="Secret word..."
            style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `2px solid ${passwordError ? "#ef4444" : "#e5e7eb"}`, fontSize: 16, fontFamily: "'Nunito', sans-serif", boxSizing: "border-box", marginBottom: 8, outline: "none" }}
          />
          {passwordError && <p style={{ color: "#ef4444", fontSize: 12, margin: "0 0 8px" }}>Nope! Try again.</p>}
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setMode("kids"); setPasswordInput(""); setPasswordError(false); }} style={{ flex: 1, background: "#f3f4f6", border: "none", borderRadius: 12, padding: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", color: "#6b7280" }}>Cancel</button>
            <button onClick={handleParentUnlock} style={{ flex: 1, background: "#1a1a2e", color: "white", border: "none", borderRadius: 12, padding: 12, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Enter</button>
          </div>
        </div>
      </div>
    );
  }

  // ─── SUMMARY ─────────────────────────────────────────────────────────────
  if (mode === "summary") {
    return (
      <div style={{ minHeight: "100vh", background: "#f8f7f4", fontFamily: "'Nunito', sans-serif" }}>
        <div style={{ maxWidth: 480, margin: "0 auto", padding: "32px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>🏆</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", margin: "0 0 4px" }}>Day Complete!</h1>
          <p style={{ color: "#6b7280", marginBottom: 20 }}>You made the whole menu today. Legends.</p>

          {earnedBadges.length > 0 && (
            <div style={{ background: "#1a1a2e", borderRadius: 20, padding: "18px", marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.6)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Today's Badges</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                {earnedBadges.map((b, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 16, padding: "8px 14px", fontSize: 14, fontWeight: 800, color: "white" }}>{b.emoji} {b.label}</div>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
            {activeBlocks.map((block) => {
              const cat = CATEGORIES[block.category];
              const p = picks[block.id] || {};
              return (
                <div key={block.id} style={{ background: "white", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
                  <span style={{ fontSize: 22 }}>{cat.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 13, color: "#1a1a2e" }}>{block.label}</div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>
                      {block.blockType === "free" ? "Free play 🌈" : `${p.oldest?.emoji || ""} ${p.oldest?.name || ""} · ${p.youngest?.emoji || ""} ${p.youngest?.name || ""}`}
                    </div>
                  </div>
                  <span style={{ fontSize: 18 }}>✅</span>
                </div>
              );
            })}
          </div>

          <button onClick={() => {
            setPicks({}); setCompletedBlocks({}); setEarnedBadges([]);
            setCompletionMsg(""); setActiveBlock(activeBlocks[0]?.id);
            setActivePicker("oldest"); setMode("parent");
          }} style={{
            width: "100%", background: "#1a1a2e", color: "white",
            border: "none", borderRadius: 16, padding: "18px",
            fontSize: 16, fontWeight: 900, cursor: "pointer"
          }}>🌅 Plan Tomorrow</button>
        </div>
      </div>
    );
  }
}
