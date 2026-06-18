const NQT_DATA = [
  {
    id: "quant",
    name: "Quantitative Ability",
    icon: `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" xmlns="http://www.w3.org/2000/svg"><path d="M4 5h6M4 9h6M4 19h6M4 15h6M10 5L4 19M10 15L4 9M15 7h6M15 17h6M18 14v6M18 4v6"></path></svg>`,
    color: "var(--quant-color)",
    bg: "var(--quant-bg)",
    topics: [
      { name: "Clocks & Calendar" },
      { name: "Series and Progressions" },
      { name: "Equations" },
      { name: "Averages" },
      { name: "Area Shapes & Perimeter" },
      { name: "Numbers & Decimal Fractions" },
      { name: "Number System" },
      { name: "LCM & HCF" },
      { name: "Percentages" },
      { name: "Allegations and Mixtures" },
      { name: "Probability" },
      { name: "Ratios" },
      { name: "Proportion" },
      { name: "Work and Time" },
      { name: "Geometry" },
      { name: "Divisibility" },
      { name: "Profit and Loss" },
      { name: "Ages" },
      { name: "Speed Distance and Time" },
      { name: "Pie Charts" },
      { name: "Mean Median Mode Variance and Standard Deviation" },
      { name: "Permutations & Combinations" },
      { name: "Logarithms" },
      { name: "Advanced Geometry" },
      { name: "Trigonometry" }
    ]
  },
  {
    id: "reasoning",
    name: "Reasoning Ability",
    icon: `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>`,
    color: "var(--reason-color)",
    bg: "var(--reason-bg)",
    topics: [
      { name: "Blood Relations" },
      { name: "Seating Arrangement" },
      { name: "Coding-Decoding" },
      { name: "Data Sufficiency" },
      { name: "Data Arrangements" },
      { name: "Distance and Directions" },
      { name: "Statement and Conclusion" },
      { name: "Data Interpretation" },
      { name: "Syllogism" },
      { name: "Word Pattern" },
      { name: "Letter Series" },
      { name: "Number Series" },
      { name: "Directional Sense" },
      { name: "Cube Folding Paper Cuts and Folds" },
      { name: "Decision Making" },
      { name: "Complex Puzzles" }
    ]
  },
  {
    id: "verbal",
    name: "Verbal Ability",
    icon: `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    color: "var(--verbal-color)",
    bg: "var(--verbal-bg)",
    topics: [
      { name: "Sentence Completion" },
      { name: "Words Completion" },
      { name: "Reading Comprehension" },
      { name: "Para Jumbles" },
      { name: "Error Detection" },
      { name: "Sentence Building" },
      { name: "Idioms & Phrases" }
    ]
  }
];

// Reactive Application State
let state = {
  completed: {},     // key: "static-index" or "custom-timestamp" -> boolean
  notes: {},         // key: "static-index" or "custom-timestamp" -> string
  customTopics: {    // sectionId -> Array of { id: "custom-timestamp", name: "string" }
    quant: [],
    reasoning: [],
    verbal: []
  },
  activeSection: "quant",
  filter: "all",     // "all", "pending", "completed"
  search: ""
};

// DOM Elements
const overallPercentEl = document.getElementById("overall-percent");
const overallBarEl = document.getElementById("overall-bar");
const overallFractionEl = document.getElementById("overall-fraction");
const sectionCardsContainer = document.getElementById("section-cards");
const topicsContainer = document.getElementById("topics-list");
const activeSectionTitleEl = document.getElementById("active-section-title");
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter-btn");
const resetBtn = document.getElementById("reset-btn");

// Custom Topic Form Elements
const customTopicForm = document.getElementById("custom-topic-form");
const customTopicInput = document.getElementById("custom-topic-input");

// Initialize application
function init() {
  loadState();
  setupEventListeners();
  renderDashboard();
  renderTopics();
}

// Load State from LocalStorage
function loadState() {
  const savedCompleted = localStorage.getItem("nqt_rebuild_completed");
  const savedNotes = localStorage.getItem("nqt_rebuild_notes");
  const savedCustom = localStorage.getItem("nqt_rebuild_custom_topics");
  const savedSection = localStorage.getItem("nqt_rebuild_active_section");

  if (savedCompleted) state.completed = JSON.parse(savedCompleted);
  if (savedNotes) state.notes = JSON.parse(savedNotes);
  if (savedSection) state.activeSection = savedSection;
  if (savedCustom) {
    state.customTopics = JSON.parse(savedCustom);
  } else {
    // Initial setup if empty
    state.customTopics = { quant: [], reasoning: [], verbal: [] };
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem("nqt_rebuild_completed", JSON.stringify(state.completed));
  localStorage.setItem("nqt_rebuild_notes", JSON.stringify(state.notes));
  localStorage.setItem("nqt_rebuild_custom_topics", JSON.stringify(state.customTopics));
  localStorage.setItem("nqt_rebuild_active_section", state.activeSection);
}

// Setup Event Listeners
function setupEventListeners() {
  // Search input
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.toLowerCase();
    renderTopics();
  });

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      renderTopics();
    });
  });

  // Add Custom Topic Form Submission
  customTopicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const topicName = customTopicInput.value.trim();
    if (!topicName) return;

    const timestampId = `custom-${Date.now()}`;
    const newTopic = {
      id: timestampId,
      name: topicName
    };

    state.customTopics[state.activeSection].push(newTopic);
    customTopicInput.value = "";
    
    saveState();
    renderDashboard();
    renderTopics();
    showToast("Custom topic added!");
  });

  // Reset Progress Button
  resetBtn.addEventListener("click", () => {
    const confirmReset = confirm("Are you sure you want to reset all preparation progress, checked status, notes, and custom topics? This cannot be undone.");
    if (confirmReset) {
      state.completed = {};
      state.notes = {};
      state.customTopics = { quant: [], reasoning: [], verbal: [] };
      saveState();
      
      searchInput.value = "";
      state.search = "";
      state.filter = "all";
      filterBtns.forEach(b => b.classList.remove("active"));
      document.querySelector('[data-filter="all"]').classList.add("active");
      
      renderDashboard();
      renderTopics();
      showToast("All progress reset.");
    }
  });
}

// Calculate Progress Metrics across default and custom topics
function calculateProgress() {
  let totalTopics = 0;
  let totalCompleted = 0;
  const sectionStats = {};

  NQT_DATA.forEach(section => {
    const sId = section.id;
    const staticLength = section.topics.length;
    const customList = state.customTopics[sId] || [];
    const totalSectLength = staticLength + customList.length;
    
    let sectCompleted = 0;

    // Static topics completion
    section.topics.forEach((_, idx) => {
      const uniqueId = `static-${sId}-${idx}`;
      if (state.completed[uniqueId]) {
        sectCompleted++;
      }
    });

    // Custom topics completion
    customList.forEach(ct => {
      if (state.completed[ct.id]) {
        sectCompleted++;
      }
    });

    totalTopics += totalSectLength;
    totalCompleted += sectCompleted;
    
    sectionStats[sId] = {
      completed: sectCompleted,
      total: totalSectLength,
      percentage: Math.round((sectCompleted / totalSectLength) * 100) || 0
    };
  });

  const overallPercent = Math.round((totalCompleted / totalTopics) * 100) || 0;

  return {
    overallPercent,
    totalCompleted,
    totalTopics,
    sections: sectionStats
  };
}

// Render Dashboard (Cards & Global Progress)
function renderDashboard() {
  const stats = calculateProgress();

  // Overall text & bar
  overallPercentEl.textContent = `${stats.overallPercent}%`;
  overallBarEl.style.width = `${stats.overallPercent}%`;
  overallFractionEl.textContent = `${stats.totalCompleted} of ${stats.totalTopics} topics completed`;

  // Render Section Cards
  sectionCardsContainer.innerHTML = "";
  NQT_DATA.forEach(section => {
    const activeClass = state.activeSection === section.id ? "active" : "";
    const sectStats = stats.sections[section.id];

    const card = document.createElement("div");
    card.className = `section-card ${activeClass}`;
    card.style.setProperty("--sec-color", section.color);
    card.style.setProperty("--sec-bg", section.bg);
    card.innerHTML = `
      <div class="card-header">
        <div class="card-icon">${section.icon}</div>
        <h3 class="card-name">${section.name}</h3>
      </div>
      <div class="card-progress">
        <div class="progress-info">
          <span class="fraction">${sectStats.completed}/${sectStats.total} Topics</span>
          <span class="percent">${sectStats.percentage}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${sectStats.percentage}%"></div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      state.activeSection = section.id;
      saveState();
      document.querySelectorAll(".section-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      // Reset search/filter inputs when switching sections
      renderTopics();
    });

    sectionCardsContainer.appendChild(card);
  });
}

// Render Topics List for Active Section (combined static & custom)
function renderTopics() {
  const section = NQT_DATA.find(s => s.id === state.activeSection);
  if (!section) return;

  activeSectionTitleEl.textContent = section.name;
  topicsContainer.innerHTML = "";

  // Combine static topics and custom topics for this section
  const staticTopicsMapped = section.topics.map((t, idx) => ({
    id: `static-${section.id}-${idx}`,
    name: t.name,
    practice: t.practice || null,
    isCustom: false
  }));

  const customTopicsMapped = (state.customTopics[section.id] || []).map(ct => ({
    id: ct.id,
    name: ct.name,
    practice: null,
    isCustom: true
  }));

  const combinedTopics = [...staticTopicsMapped, ...customTopicsMapped];

  // Apply Search and Filters
  const filteredTopics = combinedTopics.filter(topic => {
    // Search text query
    const noteText = (state.notes[topic.id] || "").toLowerCase();
    const matchesSearch = topic.name.toLowerCase().includes(state.search) || 
                          noteText.includes(state.search);

    // Filter type (All / Pending / Completed)
    const isCompleted = !!state.completed[topic.id];
    let matchesFilter = true;
    if (state.filter === "pending") matchesFilter = !isCompleted;
    if (state.filter === "completed") matchesFilter = isCompleted;

    return matchesSearch && matchesFilter;
  });

  if (filteredTopics.length === 0) {
    topicsContainer.innerHTML = `
      <div class="empty-state">
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" class="w-10 h-10" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p>No topics found matching current filters.</p>
      </div>
    `;
    return;
  }

  filteredTopics.forEach(topic => {
    const isCompleted = !!state.completed[topic.id];
    const savedNote = state.notes[topic.id] || "";

    const topicRow = document.createElement("div");
    topicRow.className = `topic-row ${isCompleted ? 'completed' : ''}`;
    topicRow.style.setProperty("--sec-color", section.color);

    // Practice items list (specific to Coding section default items)
    let practiceHtml = "";
    if (topic.practice && topic.practice.length > 0) {
      practiceHtml = `
        <div class="practice-box">
          <span class="practice-title">Practice Challenges:</span>
          <ul class="practice-list">
            ${topic.practice.map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    // Custom topics get a delete button
    let deleteBtnHtml = "";
    if (topic.isCustom) {
      deleteBtnHtml = `
        <button class="delete-topic-btn" title="Delete custom topic" aria-label="Delete custom topic">
          <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4" xmlns="http://www.w3.org/2000/svg"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        </button>
      `;
    }

    topicRow.innerHTML = `
      <div class="topic-main">
        <label class="checkbox-container">
          <input type="checkbox" ${isCompleted ? 'checked' : ''} class="topic-checkbox" data-id="${topic.id}">
          <span class="checkmark"></span>
        </label>
        <div class="topic-details">
          <div class="topic-header-row">
            <h4 class="topic-name">${topic.name}</h4>
            ${deleteBtnHtml}
          </div>
          ${practiceHtml}
          
          <div class="note-input-container">
            <label class="note-label">My Notes & Study Details:</label>
            <textarea 
              placeholder="Type your notes, study details, key formulas, or schedule revisions here..." 
              class="note-textarea" 
              data-id="${topic.id}">${savedNote}</textarea>
          </div>
        </div>
      </div>
    `;

    // Handle checkbox change
    const checkbox = topicRow.querySelector(".topic-checkbox");
    checkbox.addEventListener("change", (e) => {
      const topicId = e.target.dataset.id;
      if (e.target.checked) {
        state.completed[topicId] = true;
        topicRow.classList.add("completed");
      } else {
        delete state.completed[topicId];
        topicRow.classList.remove("completed");
      }
      saveState();
      renderDashboard();
    });

    // Handle Notes text area input - Auto Save (Immediate Save)
    const textarea = topicRow.querySelector(".note-textarea");
    textarea.addEventListener("input", (e) => {
      const topicId = e.target.dataset.id;
      const textVal = e.target.value;
      if (textVal.trim()) {
        state.notes[topicId] = textVal;
      } else {
        delete state.notes[topicId];
      }
      saveState();
    });

    // Handle custom topic deletion
    if (topic.isCustom) {
      const deleteBtn = topicRow.querySelector(".delete-topic-btn");
      deleteBtn.addEventListener("click", () => {
        const confirmDelete = confirm(`Are you sure you want to delete the custom topic "${topic.name}"?`);
        if (confirmDelete) {
          // Remove custom topic entry
          state.customTopics[section.id] = state.customTopics[section.id].filter(ct => ct.id !== topic.id);
          
          // Clear associated state values
          delete state.completed[topic.id];
          delete state.notes[topic.id];
          
          saveState();
          renderDashboard();
          renderTopics();
          showToast("Custom topic deleted.");
        }
      });
    }

    topicsContainer.appendChild(topicRow);
  });
}

// Custom simple notification Toast
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = "toast show";
  setTimeout(() => {
    toast.className = "toast";
  }, 2000);
}

// Start app
document.addEventListener("DOMContentLoaded", init);
