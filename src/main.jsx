import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const STORAGE_KEY = "project-tracker.projects";
const STATUSES = ["In Progress", "On Hold", "Finished", "Done"];
const PRIORITIES = ["High", "Medium", "Low"];
const PROJECT_FIELDS = [
  "id",
  "name",
  "category",
  "status",
  "priority",
  "description",
  "nextStep",
  "createdAt",
  "updatedAt",
  "archived",
];
const PATCH_ALLOWED_FIELDS = ["name", "category", "status", "priority", "description", "nextStep", "archived"];
const PATCH_TEMPLATE = {
  type: "project_tracker_patch",
  updates: [
    {
      matchBy: "name",
      name: "",
      changes: {},
    },
  ],
};
const PATCH_UNDO_KEY = "project-tracker.lastPatchBackup";
const WEEK_NOTE_KEY = "project-tracker.weekNote";
const DEFAULT_WEEK_NOTE = "AgentForge demo, AI analyst roles, LinkedIn project proof.";

const seedProjects = [
  {
    name: "AgentForge",
    category: "AI Coding",
    status: "In Progress",
    priority: "High",
    description: "Desktop AI agent builder for creating local workflows, tools, and model-backed automations.",
    nextStep: "Stabilize the workflow runner and capture a polished demo path.",
    createdAt: "2026-05-01",
    updatedAt: "2026-05-25",
  },
  {
    name: "Real-Time Market Intelligence Dashboard",
    category: "Business Intelligence",
    status: "In Progress",
    priority: "High",
    description: "Dashboard for watching live market signals, alerts, and decision-ready summaries.",
    nextStep: "Define the first data sources and sketch the alert severity model.",
    createdAt: "2026-04-12",
    updatedAt: "2026-05-18",
  },
  {
    name: "AI Helpdesk Ticket Triage System",
    category: "AI Automation",
    status: "Finished",
    priority: "High",
    description: "Classifies support tickets, suggests priority, and drafts first-response notes.",
    nextStep: "Package screenshots and write a LinkedIn project post.",
    createdAt: "2026-03-15",
    updatedAt: "2026-05-08",
  },
  {
    name: "ORION Desktop AI Assistant",
    category: "AI Assistant",
    status: "In Progress",
    priority: "High",
    description: "Personal desktop assistant concept for task execution, memory, and project context.",
    nextStep: "Narrow the MVP to three daily workflows and one local memory surface.",
    createdAt: "2026-02-20",
    updatedAt: "2026-05-21",
  },
  {
    name: "Market Rush: Rags to Riches",
    category: "Game Dev",
    status: "On Hold",
    priority: "Medium",
    description: "Trading and progression game concept built around risk, upgrades, and market momentum.",
    nextStep: "Write a one-page core loop and monetization-safe progression outline.",
    createdAt: "2026-01-29",
    updatedAt: "2026-04-22",
  },
  {
    name: "Superstition / Press Your Luck Roblox Game",
    category: "Roblox",
    status: "In Progress",
    priority: "Medium",
    description: "Luck-driven Roblox game concept with escalating stakes and social tension.",
    nextStep: "Prototype a round loop with risk tiers and clean failure feedback.",
    createdAt: "2026-02-05",
    updatedAt: "2026-05-14",
  },
  {
    name: "F-Zero 99 Roblox Concept",
    category: "Roblox",
    status: "On Hold",
    priority: "Low",
    description: "High-speed elimination racing concept adapted for Roblox-scale multiplayer.",
    nextStep: "Research vehicle controller options before committing to a prototype.",
    createdAt: "2026-02-08",
    updatedAt: "2026-04-02",
  },
  {
    name: "Mystic Quest Roblox Concept",
    category: "Roblox",
    status: "On Hold",
    priority: "Low",
    description: "Adventure RPG concept with quests, discovery, and collectible progression.",
    nextStep: "Define the first 10-minute player experience.",
    createdAt: "2026-02-11",
    updatedAt: "2026-03-28",
  },
  {
    name: "AI Resume Update",
    category: "Career",
    status: "Done",
    priority: "High",
    description: "Refresh resume positioning around AI tooling, technical support, and analyst strengths.",
    nextStep: "Keep a version tailored for AI analyst roles.",
    createdAt: "2026-04-20",
    updatedAt: "2026-05-10",
  },
  {
    name: "LinkedIn Project Posting",
    category: "Career",
    status: "In Progress",
    priority: "Medium",
    description: "Publish project screenshots and concise writeups to build visible momentum.",
    nextStep: "Post the helpdesk triage system with a clean before-and-after story.",
    createdAt: "2026-04-24",
    updatedAt: "2026-05-23",
  },
  {
    name: "AI Business / Systems Analyst Job Search",
    category: "Career",
    status: "In Progress",
    priority: "High",
    description: "Track applications, role targets, and portfolio proof points for AI business and systems analyst work.",
    nextStep: "Build a short list of 12 roles and map each to one project proof point.",
    createdAt: "2026-05-02",
    updatedAt: "2026-05-24",
  },
  {
    name: "AI-901 Study Plan",
    category: "Career",
    status: "In Progress",
    priority: "High",
    description: "Certification study plan for AI fundamentals, responsible AI, and practical cloud AI concepts.",
    nextStep: "Schedule three focused study blocks and complete the first practice quiz.",
    createdAt: "2026-05-20",
    updatedAt: "2026-05-25",
  },
  {
    name: "Driving School Class 4 Instructor Side Hustle",
    category: "Business",
    status: "On Hold",
    priority: "Medium",
    description: "Side business idea around Class 4 driving instruction and local learner support.",
    nextStep: "Estimate licensing, insurance, and first-customer acquisition costs.",
    createdAt: "2026-01-18",
    updatedAt: "2026-03-12",
  },
  {
    name: "AI Consulting for Small Businesses",
    category: "Business",
    status: "In Progress",
    priority: "High",
    description: "Service offering for practical automation, workflows, and AI adoption for small teams.",
    nextStep: "Create three fixed-scope starter packages with clear outcomes.",
    createdAt: "2026-03-05",
    updatedAt: "2026-05-19",
  },
  {
    name: "ComfyUI Image Generation Pipeline",
    category: "AI Media",
    status: "Finished",
    priority: "Medium",
    description: "Local image generation workflow for reusable prompts, models, and visual assets.",
    nextStep: "Document the pipeline and favorite presets.",
    createdAt: "2026-02-27",
    updatedAt: "2026-05-03",
  },
  {
    name: "Local LLM Without Ollama",
    category: "Local AI",
    status: "In Progress",
    priority: "High",
    description: "Local language model setup using direct runtimes and lightweight orchestration.",
    nextStep: "Benchmark one small model and one coding model on the same prompt set.",
    createdAt: "2026-04-30",
    updatedAt: "2026-05-22",
  },
  {
    name: "Own Virus Scanner Idea",
    category: "Security",
    status: "On Hold",
    priority: "Low",
    description: "Exploration of malware scanning concepts, signatures, heuristics, and safe local analysis.",
    nextStep: "Write a safe research-only scope before any technical work.",
    createdAt: "2026-01-11",
    updatedAt: "2026-02-06",
  },
  {
    name: "GPU Heat-to-Electricity Idea",
    category: "Hardware",
    status: "On Hold",
    priority: "Low",
    description: "Speculative hardware concept for reclaiming waste heat from high-performance GPUs.",
    nextStep: "Do a quick feasibility note on thermoelectric efficiency limits.",
    createdAt: "2026-01-08",
    updatedAt: "2026-02-01",
  },
  {
    name: "Prediction Market / PolyTrade Assistant",
    category: "Trading Tools",
    status: "In Progress",
    priority: "High",
    description: "Assistant for prediction market monitoring, market research, and disciplined trade workflows.",
    nextStep: "Lock down risk rules and build a clean market-watch page.",
    createdAt: "2026-04-08",
    updatedAt: "2026-05-25",
  },
].map((project, index) => ({
  id: createId(`seed-${index}`),
  archived: false,
  ...project,
}));

function App() {
  const [projects, setProjects] = useState(loadProjects);
  const [filters, setFilters] = useState({ search: "", status: "all", category: "all", priority: "all" });
  const [sort, setSort] = useState("updatedAt-desc");
  const [editingProject, setEditingProject] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [canUndoPatch, setCanUndoPatch] = useState(() => Boolean(localStorage.getItem(PATCH_UNDO_KEY)));
  const [weekNote, setWeekNote] = useState(() => localStorage.getItem(WEEK_NOTE_KEY) ?? DEFAULT_WEEK_NOTE);

  const activeProjects = useMemo(() => projects.filter((project) => !project.archived), [projects]);
  const categories = useMemo(
    () => [...new Set(activeProjects.map((project) => project.category))].sort(),
    [activeProjects],
  );
  const isArchivedView = filters.status === "archived";
  const filteredProjects = useMemo(() => {
    if (filters.status === "archived") {
      const archivedProjects = projects.filter((p) => p.archived);
      return getFilteredProjects(archivedProjects, { ...filters, status: "all" }, sort);
    }
    return getFilteredProjects(activeProjects, filters, sort);
  }, [projects, activeProjects, filters, sort]);
  const counts = useMemo(() => getCounts(activeProjects), [activeProjects]);

  function commitProjects(nextProjects) {
    const normalized = normalizeProjects(nextProjects);
    setProjects(normalized);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  }

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function openNewProject() {
    setEditingProject(null);
    setIsFormOpen(true);
  }

  function openEditProject(project) {
    setEditingProject(project);
    setIsFormOpen(true);
  }

  function saveProject(project) {
    const existing = projects.some((item) => item.id === project.id);
    const nextProjects = existing
      ? projects.map((item) => (item.id === project.id ? project : item))
      : [project, ...projects];

    commitProjects(nextProjects);
    setIsFormOpen(false);
    setEditingProject(null);
    showToast("Project saved.");
  }

  function archiveProject(projectId) {
    commitProjects(
      projects.map((project) =>
        project.id === projectId ? { ...project, archived: true, updatedAt: today() } : project,
      ),
    );
    showToast("Project archived.");
  }

  function restoreProject(projectId) {
    commitProjects(
      projects.map((project) =>
        project.id === projectId ? { ...project, archived: false, updatedAt: today() } : project,
      ),
    );
    showToast("Project restored.");
  }

  function deleteProject(projectId) {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    if (!confirm(`Delete "${project.name}"? This removes it from local storage.`)) return;
    commitProjects(projects.filter((item) => item.id !== projectId));
    showToast("Project deleted.");
  }

  function resetDemoData() {
    if (!confirm("Reset the board to the original demo projects?")) return;

    commitProjects(
      seedProjects.map((project, index) => ({
        ...project,
        id: createId(`seed-reset-${index}`),
      })),
    );
    resetViewState();
    showToast("Demo data reset.");
  }

  function resetViewState() {
    setFilters({ search: "", status: "all", category: "all", priority: "all" });
    setSort("updatedAt-desc");
  }

  function updateWeekNote(value) {
    setWeekNote(value);
    localStorage.setItem(WEEK_NOTE_KEY, value);
  }

  async function handleImport(importedProjects) {
    validateImportedProjects(importedProjects);
    const normalized = normalizeProjects(importedProjects);
    if (!normalized.length) throw new Error("No valid projects found.");
    if (!confirm(`Import ${normalized.length} projects and replace the current board?`)) return;

    commitProjects(normalized);
    resetViewState();
    showToast("JSON projects imported.");
  }

  function applyPatchChanges(changes) {
    const updatesById = new Map();
    changes.forEach((change) => {
      const existing = updatesById.get(change.projectId) || {};
      updatesById.set(change.projectId, {
        ...existing,
        [change.field]: change.newValue,
      });
    });

    localStorage.setItem(PATCH_UNDO_KEY, JSON.stringify(projects));
    setCanUndoPatch(true);

    commitProjects(
      projects.map((project) => {
        const update = updatesById.get(project.id);
        return update ? { ...project, ...update, updatedAt: today() } : project;
      }),
    );
    showToast(`Applied ${changes.length} patch change${changes.length === 1 ? "" : "s"}.`);
  }

  function undoLastPatch() {
    const backup = localStorage.getItem(PATCH_UNDO_KEY);
    if (!backup) {
      showToast("No patch backup available.");
      setCanUndoPatch(false);
      return;
    }

    try {
      const previousProjects = JSON.parse(backup);
      commitProjects(previousProjects);
      localStorage.removeItem(PATCH_UNDO_KEY);
      setCanUndoPatch(false);
      showToast("Last patch undone.");
    } catch {
      localStorage.removeItem(PATCH_UNDO_KEY);
      setCanUndoPatch(false);
      showToast("Could not undo last patch.");
    }
  }

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => setToast(""), 2600);
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeStatus={filters.status}
        onStatusChange={(status) => updateFilter("status", status)}
        weekNote={weekNote}
        onWeekNoteChange={updateWeekNote}
      />

      <main className="main-content">
        <section className="topbar" aria-label="Project Tracker header">
          <div>
            <p className="eyebrow">Personal portfolio ops</p>
            <h2>Track every idea from spark to shipped.</h2>
          </div>

          <ExportPanel
            projects={projects}
            filteredProjects={filteredProjects}
            onImport={handleImport}
            onNewProject={openNewProject}
            onToast={showToast}
          />
        </section>

        <SummaryCards counts={counts} />

        <FilterBar
          filters={filters}
          sort={sort}
          categories={categories}
          onFilterChange={updateFilter}
          onSortChange={setSort}
        />

        <ChatGptPatchUpdate projects={projects} onApply={applyPatchChanges} onToast={showToast} />

        <section className="project-toolbar" aria-live="polite">
          <p>
            Showing {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"}
          </p>
          <div className="toolbar-actions">
            {canUndoPatch && (
              <button className="text-button" type="button" onClick={undoLastPatch}>
                Undo Last Patch
              </button>
            )}
            <button className="text-button" type="button" onClick={resetDemoData}>
              Reset Demo Data
            </button>
          </div>
        </section>

        <ProjectList
          projects={filteredProjects}
          isArchivedView={isArchivedView}
          onEdit={openEditProject}
          onArchive={archiveProject}
          onRestore={restoreProject}
          onDelete={deleteProject}
        />
      </main>

      {isFormOpen && (
        <ProjectForm
          project={editingProject}
          categories={categories}
          onCancel={() => setIsFormOpen(false)}
          onSave={saveProject}
        />
      )}

      <div className="toast" role="status" aria-live="polite" hidden={!toast}>
        {toast}
      </div>
    </div>
  );
}

function Sidebar({ activeStatus, onStatusChange, weekNote, onWeekNoteChange }) {
  return (
    <aside className="sidebar" aria-label="Workspace navigation">
      <div className="brand-lockup">
        <div className="brand-mark" aria-hidden="true">
          PC
        </div>
        <div>
          <p className="eyebrow">Workspace</p>
          <h1>Project Tracker</h1>
        </div>
      </div>

      <nav className="side-nav" aria-label="Project views">
        {["all", ...STATUSES].map((status) => (
          <button
            className={`nav-item ${activeStatus === status ? "is-active" : ""}`}
            type="button"
            key={status}
            onClick={() => onStatusChange(status)}
          >
            <span className={`nav-icon ${statusClass(status)}`} aria-hidden="true"></span>
            {status === "all" ? "All Projects" : status}
          </button>
        ))}
        <button
          className={`nav-item ${activeStatus === "archived" ? "is-active" : ""}`}
          type="button"
          onClick={() => onStatusChange("archived")}
        >
          <span className="nav-icon archived" aria-hidden="true"></span>
          Archived
        </button>
      </nav>

      <div className="sidebar-note">
        <p className="note-title">This week</p>
        <textarea
          className="sidebar-note-input"
          value={weekNote}
          rows={3}
          placeholder="What's your focus this week?"
          onChange={(event) => onWeekNoteChange(event.target.value)}
        />
      </div>
    </aside>
  );
}

function SummaryCards({ counts }) {
  return (
    <section className="summary-grid" aria-label="Project summary">
      {[
        ["Total", counts.total],
        ["In Progress", counts["In Progress"]],
        ["On Hold", counts["On Hold"]],
        ["Finished", counts.Finished],
        ["Done", counts.Done],
      ].map(([label, value]) => (
        <article className="summary-card" key={label}>
          <span className="summary-label">{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

function FilterBar({ filters, sort, categories, onFilterChange, onSortChange }) {
  return (
    <section className="controls" aria-label="Project filters">
      <label className="search-field">
        <span className="visually-hidden">Search projects</span>
        <input
          type="search"
          placeholder="Search projects, descriptions, next steps..."
          value={filters.search}
          onChange={(event) => onFilterChange("search", event.target.value)}
        />
      </label>

      <div className="control-group">
        <SelectControl label="Status" value={filters.status} onChange={(value) => onFilterChange("status", value)}>
          <option value="all">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </SelectControl>

        <SelectControl
          label="Category"
          value={filters.category}
          onChange={(value) => onFilterChange("category", value)}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </SelectControl>

        <SelectControl
          label="Priority"
          value={filters.priority}
          onChange={(value) => onFilterChange("priority", value)}
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </SelectControl>

        <SelectControl label="Sort" value={sort} onChange={onSortChange}>
          <option value="updatedAt-desc">Last updated newest</option>
          <option value="updatedAt-asc">Last updated oldest</option>
          <option value="priority-asc">Priority high to low</option>
          <option value="priority-desc">Priority low to high</option>
          <option value="status-asc">Status workflow order</option>
          <option value="name-asc">Project name A-Z</option>
          <option value="name-desc">Project name Z-A</option>
        </SelectControl>
      </div>
    </section>
  );
}

function SelectControl({ label, value, onChange, children }) {
  return (
    <label>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function ExportPanel({ projects, filteredProjects, onImport, onNewProject, onToast }) {
  const importInputRef = useRef(null);

  async function importJsonFile(event) {
    const [file] = event.target.files;
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const importedProjects =
        Array.isArray(parsed) || (parsed && typeof parsed === "object") ? (Array.isArray(parsed) ? parsed : parsed.projects) : null;
      if (!Array.isArray(importedProjects)) throw new Error("JSON must be an array or an object with a projects array.");
      await onImport(importedProjects);
    } catch (error) {
      onToast(error.message || "Could not import JSON.");
    } finally {
      event.target.value = "";
    }
  }

  async function copyChatGptSummary() {
    try {
      await copyTextToClipboard(buildChatGptSummary(projects));
      onToast("ChatGPT summary copied.");
    } catch {
      onToast("Could not copy summary. Try again from the browser preview.");
    }
  }

  return (
    <div className="export-panel">
      <p className="export-helper">
        Use Markdown for readable ChatGPT reviews. Use JSON when you want ChatGPT to edit your project data and import it back into Project Tracker.
      </p>
      <p className="import-warning">Importing JSON may replace your current project list. Export a backup first.</p>

      <div className="topbar-actions">
        <button className="ghost-button" type="button" onClick={copyChatGptSummary}>
          Copy ChatGPT Summary
        </button>
        <button className="ghost-button" type="button" onClick={() => exportMarkdown(filteredProjects)}>
          Export Markdown Snapshot
        </button>
        <button className="ghost-button" type="button" onClick={() => exportJson(projects)}>
          Export JSON Backup
        </button>
        <button className="ghost-button" type="button" onClick={() => importInputRef.current?.click()}>
          Import JSON Update
        </button>
        <input
          className="visually-hidden"
          ref={importInputRef}
          type="file"
          accept="application/json,.json"
          onChange={importJsonFile}
        />
        <button className="ghost-button" type="button" onClick={() => exportCsv(filteredProjects)}>
          Export CSV
        </button>
        <button className="primary-button" type="button" onClick={onNewProject}>
          <span aria-hidden="true">+</span>
          New Project
        </button>
      </div>
    </div>
  );
}

function ChatGptPatchUpdate({ projects, onApply, onToast }) {
  const [patchText, setPatchText] = useState("");
  const [validation, setValidation] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  function openModal() {
    setPatchText("");
    setValidation(null);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  function validatePatch() {
    try {
      const nextValidation = buildPatchPreview(patchText, projects);
      setValidation(nextValidation);
      onToast(nextValidation.errors.length ? "Patch has blocking errors." : "Patch validation complete.");
    } catch (error) {
      const message = error.message || "Could not validate patch.";
      setValidation(createPatchValidation({ errors: [message] }));
      onToast(message);
    }
  }

  function applyPatch() {
    let nextValidation = validation;
    if (!nextValidation) {
      try {
        nextValidation = buildPatchPreview(patchText, projects);
        setValidation(nextValidation);
      } catch (error) {
        const message = error.message || "Could not validate patch.";
        setValidation(createPatchValidation({ errors: [message] }));
        onToast(message);
        return;
      }
    }

    if (nextValidation.errors.length) {
      onToast("Fix patch errors before applying.");
      return;
    }

    if (!nextValidation.changes.length) {
      onToast("No valid patch changes to apply.");
      return;
    }

    onApply(nextValidation.changes);
    closeModal();
  }

  async function copyPatchTemplate() {
    try {
      await copyTextToClipboard(JSON.stringify(PATCH_TEMPLATE, null, 2));
      onToast("Patch template copied.");
    } catch {
      onToast("Could not copy patch template.");
    }
  }

  return (
    <section className="patch-panel" aria-label="ChatGPT Update">
      <div className="patch-header">
        <div>
          <p className="eyebrow">ChatGPT Update</p>
          <h3>Apply targeted project updates from ChatGPT.</h3>
        </div>
        <button className="primary-button" type="button" onClick={openModal}>
          Apply ChatGPT Patch
        </button>
      </div>
      <p className="patch-intro">Paste a local patch from ChatGPT, validate it, then apply only the changed fields.</p>

      {isOpen && (
        <div className="modal-backdrop" role="presentation">
          <div className="modal-panel patch-modal" role="dialog" aria-modal="true" aria-label="ChatGPT Patch Import">
            <div className="modal-header">
              <div>
                <p className="eyebrow">ChatGPT Update</p>
                <h3>Apply ChatGPT Patch</h3>
              </div>
              <button className="icon-button" type="button" onClick={closeModal} aria-label="Close dialog">
                x
              </button>
            </div>

            <p className="patch-helper">Paste a ChatGPT patch JSON block to update existing projects.</p>

            <label>
              <span>Paste ChatGPT Patch</span>
              <textarea
                className="patch-textarea"
                value={patchText}
                rows="9"
                placeholder={JSON.stringify(PATCH_TEMPLATE, null, 2)}
                onChange={(event) => {
                  setPatchText(event.target.value);
                  setValidation(null);
                }}
              ></textarea>
            </label>

            <div className="patch-template-row">
              <button className="text-button" type="button" onClick={copyPatchTemplate}>
                Copy Current Patch Template
              </button>
            </div>

            <PatchValidationSummary validation={validation} />

            <div className="modal-actions">
              <button className="ghost-button" type="button" onClick={closeModal}>
                Cancel
              </button>
              <button className="ghost-button" type="button" onClick={validatePatch}>
                Validate
              </button>
              <button className="primary-button" type="button" onClick={applyPatch} disabled={!validation || Boolean(validation.errors.length)}>
                Apply Patch
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PatchValidationSummary({ validation }) {
  if (!validation) {
    return (
      <div className="validation-summary">
        <p>Validation summary will appear here.</p>
      </div>
    );
  }

  const issueCount = validation.warnings.length + validation.errors.length;
  const hasDetails = validation.details.length > 0;

  return (
    <div className="validation-summary">
      <div className="validation-stats">
        <div>
          <span>Projects matched</span>
          <strong>{validation.matchedCount}</strong>
        </div>
        <div>
          <span>Fields changing</span>
          <strong>{validation.changes.length}</strong>
        </div>
        <div>
          <span>Warnings/errors</span>
          <strong>{issueCount}</strong>
        </div>
      </div>

      {validation.errors.map((message) => (
        <p className="patch-error" key={message}>
          {message}
        </p>
      ))}

      {validation.warnings.map((message) => (
        <p className="patch-warning" key={message}>
          {message}
        </p>
      ))}

      {hasDetails && (
        <details className="patch-details">
          <summary>View details</summary>
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Field</th>
                <th>Old value</th>
                <th>New value</th>
                <th>Warning or error</th>
              </tr>
            </thead>
            <tbody>
              {validation.details.map((detail, index) => (
                <tr key={`${detail.projectName}-${detail.field}-${index}`}>
                  <td>{detail.projectName}</td>
                  <td>{detail.field}</td>
                  <td>{stringifyPreviewValue(detail.oldValue)}</td>
                  <td>{stringifyPreviewValue(detail.newValue)}</td>
                  <td>{detail.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </div>
  );
}

function ProjectList({ projects, isArchivedView, onEdit, onArchive, onRestore, onDelete }) {
  if (!projects.length) {
    return (
      <section className="project-grid" aria-label="Project list">
        <div className="empty-state">
          {isArchivedView ? (
            <>
              <h3>No archived projects.</h3>
              <p>Projects you archive will appear here for review or recovery.</p>
            </>
          ) : (
            <>
              <h3>No projects match these filters.</h3>
              <p>Adjust the search or add a new project to keep the board moving.</p>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="project-grid" aria-label="Project list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          isArchivedView={isArchivedView}
          onEdit={onEdit}
          onArchive={onArchive}
          onRestore={onRestore}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

function ProjectCard({ project, isArchivedView, onEdit, onArchive, onRestore, onDelete }) {
  return (
    <article className={`project-card${isArchivedView ? " is-archived" : ""}`}>
      <div className="card-head">
        <div>
          <h3 className="project-title">{project.name}</h3>
          <span className="category-pill">{project.category}</span>
        </div>
        <div className="card-menu" aria-label="Project actions">
          {!isArchivedView && (
            <button className="small-button" type="button" onClick={() => onEdit(project)}>
              Edit
            </button>
          )}
          {isArchivedView ? (
            <button className="small-button" type="button" onClick={() => onRestore(project.id)}>
              Restore
            </button>
          ) : (
            <button className="small-button" type="button" onClick={() => onArchive(project.id)}>
              Archive
            </button>
          )}
          <button className="small-button" type="button" onClick={() => onDelete(project.id)}>
            Delete
          </button>
        </div>
      </div>
      <div className="card-meta">
        <span className={`status-pill ${statusClass(project.status)}`}>{project.status}</span>
        <span className={`priority-pill ${project.priority.toLowerCase()}`}>{project.priority} Priority</span>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="next-step">
        <strong>Next step</strong>
        {project.nextStep}
      </div>
      <div className="date-row">
        <span>Created {formatDate(project.createdAt)}</span>
        <span>Updated {formatDate(project.updatedAt)}</span>
      </div>
    </article>
  );
}

function ProjectForm({ project, categories, onCancel, onSave }) {
  const [draft, setDraft] = useState(
    project || {
      id: createId("project"),
      name: "",
      category: "",
      status: "In Progress",
      priority: "Medium",
      description: "",
      nextStep: "",
      createdAt: today(),
      updatedAt: today(),
      archived: false,
    },
  );

  function updateDraft(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function submitForm(event) {
    event.preventDefault();
    onSave(
      normalizeProjects([
        {
          ...draft,
          updatedAt: today(),
        },
      ])[0],
    );
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <form className="modal-panel project-modal" onSubmit={submitForm}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">Project record</p>
            <h3>{project ? "Edit Project" : "New Project"}</h3>
          </div>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close dialog">
            x
          </button>
        </div>

        <div className="form-grid">
          <label className="span-2">
            <span>Project name</span>
            <input value={draft.name} required maxLength="90" onChange={(event) => updateDraft("name", event.target.value)} />
          </label>
          <label>
            <span>Category</span>
            <input
              value={draft.category}
              required
              maxLength="40"
              list="categorySuggestions"
              onChange={(event) => updateDraft("category", event.target.value)}
            />
          </label>
          <SelectControl label="Status" value={draft.status} onChange={(value) => updateDraft("status", value)}>
            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </SelectControl>
          <SelectControl label="Priority" value={draft.priority} onChange={(value) => updateDraft("priority", value)}>
            {PRIORITIES.map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </SelectControl>
          <label>
            <span>Date created</span>
            <input
              value={draft.createdAt}
              type="date"
              required
              onChange={(event) => updateDraft("createdAt", event.target.value)}
            />
          </label>
          <label className="span-2">
            <span>Description</span>
            <textarea
              value={draft.description}
              required
              maxLength="320"
              rows="3"
              onChange={(event) => updateDraft("description", event.target.value)}
            ></textarea>
          </label>
          <label className="span-2">
            <span>Next step</span>
            <textarea
              value={draft.nextStep}
              required
              maxLength="220"
              rows="2"
              onChange={(event) => updateDraft("nextStep", event.target.value)}
            ></textarea>
          </label>
        </div>

        <datalist id="categorySuggestions">
          {categories.map((category) => (
            <option value={category} key={category}></option>
          ))}
        </datalist>

        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="primary-button" type="submit">
            Save Project
          </button>
        </div>
      </form>
    </div>
  );
}

function loadProjects() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProjects));
    return seedProjects;
  }

  try {
    const parsed = JSON.parse(saved);
    const normalized = Array.isArray(parsed) ? normalizeProjects(parsed) : seedProjects;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch {
    return seedProjects;
  }
}

function normalizeProjects(projects) {
  return projects.map((project, index) => {
    const createdAt = normalizeDate(project.createdAt) || today();
    const updatedAt = normalizeDate(project.updatedAt) || createdAt;

    return {
      id: String(project.id || createId(`import-${index}`)),
      name: String(project.name || "Untitled Project").trim(),
      category: String(project.category || "General").trim(),
      status: STATUSES.includes(project.status) ? project.status : "In Progress",
      priority: PRIORITIES.includes(project.priority) ? project.priority : "Medium",
      description: String(project.description || "").trim(),
      nextStep: String(project.nextStep || "").trim(),
      createdAt,
      updatedAt,
      archived: Boolean(project.archived),
    };
  });
}

function validateImportedProjects(projects) {
  if (!Array.isArray(projects)) {
    throw new Error("JSON must be an array or an object with a projects array.");
  }

  if (!projects.length) {
    throw new Error("JSON import did not include any projects.");
  }

  projects.forEach((project, index) => {
    if (!project || typeof project !== "object" || Array.isArray(project)) {
      throw new Error(`Project ${index + 1} must be an object.`);
    }

    const missingFields = PROJECT_FIELDS.filter((field) => !(field in project));
    if (missingFields.length) {
      throw new Error(`Project ${index + 1} is missing: ${missingFields.join(", ")}.`);
    }

    const textFields = ["id", "name", "category", "description", "nextStep", "createdAt", "updatedAt"];
    const invalidTextField = textFields.find((field) => typeof project[field] !== "string" || !project[field].trim());
    if (invalidTextField) {
      throw new Error(`Project ${index + 1} has an invalid ${invalidTextField} field.`);
    }

    if (!STATUSES.includes(project.status)) {
      throw new Error(`Project ${index + 1} has an invalid status.`);
    }

    if (!PRIORITIES.includes(project.priority)) {
      throw new Error(`Project ${index + 1} has an invalid priority.`);
    }

    if (typeof project.archived !== "boolean") {
      throw new Error(`Project ${index + 1} must use true or false for archived.`);
    }

    if (!normalizeDate(project.createdAt) || !normalizeDate(project.updatedAt)) {
      throw new Error(`Project ${index + 1} has an invalid date.`);
    }
  });
}

function buildPatchPreview(patchText, projects) {
  if (!patchText.trim()) {
    throw new Error("Paste a ChatGPT patch before previewing changes.");
  }

  let patch;
  try {
    patch = JSON.parse(patchText);
  } catch {
    throw new Error("Patch must be valid JSON.");
  }

  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    throw new Error("Patch must be a JSON object.");
  }

  if (patch.type !== "project_tracker_patch") {
    throw new Error('Patch type must be "project_tracker_patch".');
  }

  if (!Array.isArray(patch.updates) || !patch.updates.length) {
    throw new Error("Patch must include at least one update.");
  }

  const preview = createPatchValidation();
  const matchedProjectIds = new Set();

  patch.updates.forEach((update, index) => {
    if (!update || typeof update !== "object" || Array.isArray(update)) {
      preview.errors.push(`Update ${index + 1} must be an object.`);
      preview.details.push(createPatchDetail({ message: `Update ${index + 1} must be an object.` }));
      return;
    }

    const project = findPatchProject(update, projects);
    if (!project) {
      const projectName = typeof update.name === "string" && update.name.trim() ? update.name.trim() : "Not found";
      const message = `Update ${index + 1}: project not found.`;
      preview.warnings.push(message);
      preview.details.push(createPatchDetail({ projectName, message }));
      return;
    }

    matchedProjectIds.add(project.id);

    if (!update.changes || typeof update.changes !== "object" || Array.isArray(update.changes)) {
      const message = `Update ${index + 1} for ${project.name} must include a changes object.`;
      preview.errors.push(message);
      preview.details.push(createPatchDetail({ projectName: project.name, message }));
      return;
    }

    Object.entries(update.changes).forEach(([field, newValue]) => {
      if (!PATCH_ALLOWED_FIELDS.includes(field)) {
        const message = `Update ${index + 1} for ${project.name}: ignored unknown field "${field}".`;
        preview.warnings.push(message);
        preview.details.push(
          createPatchDetail({
            projectName: project.name,
            field,
            oldValue: project[field],
            newValue,
            message,
          }),
        );
        return;
      }

      const validationError = validatePatchField(field, newValue, project.name);
      if (validationError) {
        preview.errors.push(validationError);
        preview.details.push(
          createPatchDetail({
            projectName: project.name,
            field,
            oldValue: project[field],
            newValue,
            message: validationError,
          }),
        );
        return;
      }

      if (project[field] === newValue) return;

      const change = {
        projectId: project.id,
        projectName: project.name,
        field,
        oldValue: project[field],
        newValue,
      };
      preview.changes.push(change);
      preview.details.push(createPatchDetail({ ...change, message: "Will change." }));
    });
  });

  preview.matchedCount = matchedProjectIds.size;
  return preview;
}

function createPatchValidation({ changes = [], warnings = [], errors = [], details = [], matchedCount = 0 } = {}) {
  return {
    changes,
    warnings,
    errors,
    details,
    matchedCount,
  };
}

function createPatchDetail({ projectName = "-", field = "-", oldValue = "", newValue = "", message }) {
  return {
    projectName,
    field,
    oldValue,
    newValue,
    message,
  };
}

function findPatchProject(update, projects) {
  if (typeof update.id === "string" && update.id.trim()) {
    return projects.find((project) => project.id === update.id);
  }

  if (update.matchBy === "name" && typeof update.name === "string" && update.name.trim()) {
    return projects.find((project) => project.name.toLowerCase() === update.name.trim().toLowerCase());
  }

  return null;
}

function validatePatchField(field, value, projectName) {
  if (field === "status" && !STATUSES.includes(value)) {
    return `${projectName}: status must be one of ${STATUSES.join(", ")}.`;
  }

  if (field === "priority" && !PRIORITIES.includes(value)) {
    return `${projectName}: priority must be one of ${PRIORITIES.join(", ")}.`;
  }

  if (field === "archived" && typeof value !== "boolean") {
    return `${projectName}: archived must be true or false.`;
  }

  if (["name", "category", "description", "nextStep"].includes(field) && typeof value !== "string") {
    return `${projectName}: ${field} must be text.`;
  }

  return "";
}

function getFilteredProjects(projects, filters, sort) {
  const search = filters.search.trim().toLowerCase();
  const filtered = projects.filter((project) => {
    const matchesSearch =
      !search ||
      [project.name, project.category, project.description, project.nextStep]
        .join(" ")
        .toLowerCase()
        .includes(search);
    const matchesStatus = filters.status === "all" || project.status === filters.status;
    const matchesCategory = filters.category === "all" || project.category === filters.category;
    const matchesPriority = filters.priority === "all" || project.priority === filters.priority;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  return sortProjects(filtered, sort);
}

function sortProjects(projects, sort) {
  const [field, direction] = sort.split("-");
  const multiplier = direction === "desc" ? -1 : 1;
  const priorityRank = Object.fromEntries(PRIORITIES.map((priority, index) => [priority, index]));
  const statusRank = Object.fromEntries(STATUSES.map((status, index) => [status, index]));

  return [...projects].sort((a, b) => {
    if (field === "priority") return ((priorityRank[a.priority] ?? 99) - (priorityRank[b.priority] ?? 99)) * multiplier;
    if (field === "status") return ((statusRank[a.status] ?? 99) - (statusRank[b.status] ?? 99)) * multiplier;
    if (field === "updatedAt") return (new Date(a.updatedAt) - new Date(b.updatedAt)) * multiplier;
    return a.name.localeCompare(b.name) * multiplier;
  });
}

function getCounts(projects) {
  return {
    total: projects.length,
    ...Object.fromEntries(STATUSES.map((status) => [status, projects.filter((project) => project.status === status).length])),
  };
}

function exportMarkdown(projects) {
  const rows = projects
    .map(
      (project) =>
        `| ${cleanMarkdown(project.name)} | ${cleanMarkdown(project.category)} | ${project.status} | ${project.priority} | ${cleanMarkdown(project.nextStep)} | ${project.updatedAt} |`,
    )
    .join("\n");

  downloadFile(
    `project-tracker-${today()}.md`,
    [
      "# Project Tracker",
      "",
      `Exported: ${today()}`,
      "",
      "| Project | Category | Status | Priority | Next Step | Last Updated |",
      "| --- | --- | --- | --- | --- | --- |",
      rows || "| No projects | - | - | - | - | - |",
      "",
    ].join("\n"),
    "text/markdown",
  );
}

function exportJson(projects) {
  downloadFile(`project-tracker-${today()}.json`, JSON.stringify(normalizeProjects(projects), null, 2), "application/json");
}

function exportCsv(projects) {
  const rows = [
    PROJECT_FIELDS.join(","),
    ...projects.map((project) => PROJECT_FIELDS.map((field) => csvCell(String(project[field] ?? ""))).join(",")),
  ];
  downloadFile(`project-tracker-${today()}.csv`, rows.join("\n"), "text/csv");
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function buildChatGptSummary(projects) {
  const activeProjects = projects.filter((project) => !project.archived);
  const countByStatus = countBy(activeProjects, "status", STATUSES);
  const countByPriority = countBy(activeProjects, "priority", PRIORITIES);

  const lines = [
    "Here is my current Project Tracker snapshot. Please review my projects and help me decide what should stay In Progress, what should move to On Hold, what should be marked Finished or Done, and what my top 3 next actions should be this week.",
    "",
    "Project Tracker Snapshot",
    `Total active projects: ${activeProjects.length}`,
    "",
    "Count by status:",
    ...STATUSES.map((status) => `- ${status}: ${countByStatus[status]}`),
    "",
    "Count by priority:",
    ...PRIORITIES.map((priority) => `- ${priority}: ${countByPriority[priority]}`),
    "",
    "Projects grouped by status:",
  ];

  STATUSES.forEach((status) => {
    const statusProjects = activeProjects.filter((project) => project.status === status);
    lines.push("", `${status} (${statusProjects.length})`);

    if (!statusProjects.length) {
      lines.push("- None");
      return;
    }

    statusProjects.forEach((project) => {
      lines.push(
        `- ${project.name}`,
        `  Category: ${project.category}`,
        `  Priority: ${project.priority}`,
        `  Status: ${project.status}`,
        `  Next step: ${project.nextStep}`,
      );
    });
  });

  return lines.join("\n");
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall through to the textarea copy path for stricter browser contexts.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-999px";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function countBy(items, property, labels) {
  return labels.reduce((counts, label) => {
    counts[label] = items.filter((item) => item[property] === label).length;
    return counts;
  }, {});
}

function cleanMarkdown(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function stringifyPreviewValue(value) {
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value === null || value === undefined) return "";
  return String(value);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateString}T12:00:00`));
}

function normalizeDate(value) {
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function createId(prefix) {
  return crypto.randomUUID ? crypto.randomUUID() : `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

createRoot(document.getElementById("root")).render(<App />);
