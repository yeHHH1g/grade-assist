(() => {
  const GradeAssist = (() => {
    const Config = (() => {
      const RUBRIC_TEMPLATES = {
        'five-paragraph-essay': `Thesis & Purpose (30%)\n- Clear, arguable thesis\n- Purpose aligned to prompt\n\nOrganization (25%)\n- Strong intro and conclusion\n- Logical paragraph flow\n\nEvidence & Analysis (25%)\n- Evidence supports claims\n- Analysis connects evidence to thesis\n\nStyle & Mechanics (20%)\n- Grammar and clarity\n- Academic tone`,
        'research-paper': `Research Question (20%)\n- Focused and researchable\n\nSources & Credibility (25%)\n- Scholarly sources\n- Proper integration\n\nArgumentation (25%)\n- Coherent argument\n- Counterpoints addressed\n\nMethodology (15%)\n- Appropriate approach\n\nStyle & Citation (15%)\n- Consistent citation\n- Formal academic style`,
        'discussion-post': `Prompt Response (30%)\n- Directly answers prompt\n\nCritical Thinking (25%)\n- Insightful analysis\n- Connects course concepts\n\nEngagement (20%)\n- Builds on peers or asks questions\n\nEvidence (15%)\n- Uses examples\n\nMechanics (10%)\n- Clear and concise writing`,
        'lab-report': `Hypothesis & Purpose (15%)\n- Clear and testable\n\nMethods (25%)\n- Reproducible procedure\n\nData & Results (25%)\n- Accurate data presentation\n\nAnalysis (20%)\n- Interprets results\n\nConclusion (15%)\n- Connects to hypothesis`,
        'short-answer': `Accuracy (40%)\n- Correct response\n\nReasoning (30%)\n- Shows work or rationale\n\nClarity (20%)\n- Concise and clear\n\nMechanics (10%)\n- Grammar and spelling`,
      };

      const DEMO_EXAMPLES = {
        'strong-essay': {
          label: 'Strong Essay (A-) ',
          rubric: RUBRIC_TEMPLATES['five-paragraph-essay'],
          studentWork:
            'In a world of constant notifications, deep work is a competitive advantage. This essay argues that digital minimalism is essential for students because it improves focus, reduces stress, and builds lasting academic habits. By setting boundaries on app usage and batching communication, students can reclaim attention and engage more thoughtfully with their coursework.\n\nFirst, focused attention enables stronger comprehension. When students silence alerts and schedule study sessions, they avoid multitasking and can follow complex arguments. For example, sustained reading sessions help them connect evidence to thesis statements in a way that fragmented time cannot.\n\nSecond, digital minimalism supports mental health. Constant comparison and the pressure to respond immediately create anxiety. By choosing intentional check-in windows, students reduce background stress and show up calmer for academic work.\n\nFinally, the habit of deep work compounds over time. Students who prioritize undistracted study sessions improve writing fluency, practice critical thinking, and build confidence. This is not about abandoning technology but about designing it to serve academic goals.\n\nIn conclusion, digital minimalism helps students focus, lowers stress, and builds sustainable learning habits. When students control their attention, their work becomes clearer, deeper, and more meaningful.',
          feedback: {
            grade: 'A- (92%)',
            summary: 'Clear thesis, strong organization, and thoughtful analysis. Minor improvements needed in transitions and evidence depth.',
            breakdown: [
              { criterion: 'Thesis & Purpose', score: '28/30', note: 'Strong, arguable thesis tied to prompt.' },
              { criterion: 'Organization', score: '22/25', note: 'Logical structure; transitions could be smoother.' },
              { criterion: 'Evidence & Analysis', score: '22/25', note: 'Good analysis; add one more concrete source.' },
              { criterion: 'Style & Mechanics', score: '20/20', note: 'Polished and readable.' },
            ],
            strengths: [
              'Focused, engaging thesis that frames the essay well.',
              'Consistent paragraph structure with clear topic sentences.',
              'Balanced tone and clear academic voice.',
            ],
            improvements: [
              'Add at least one citation or concrete study to strengthen evidence.',
              'Use clearer transitional phrases between body paragraphs.',
              'Expand on the final paragraph with a stronger call to action.',
            ],
            comments:
              'You present a compelling case for digital minimalism and maintain strong clarity throughout. Consider weaving in a specific research study to deepen the evidence. The flow is solid, but a few transitions could better connect the stress argument to the habit-building argument.'
          },
        },
        'mediocre-discussion': {
          label: 'Mediocre Discussion (C+)',
          rubric: RUBRIC_TEMPLATES['discussion-post'],
          studentWork:
            'I think the article was about leadership and how people should be flexible. It said that leaders should listen more and make sure everyone feels heard. I agree with that because people like being listened to. This is relevant to the course because we talked about communication. I don\'t have much else to add but I think it\'s true that leaders should be good communicators.',
          feedback: {
            grade: 'C+ (78%)',
            summary: 'Responds to the prompt but lacks depth and engagement. Needs stronger evidence and critical thinking.',
            breakdown: [
              { criterion: 'Prompt Response', score: '22/30', note: 'Answers prompt but remains surface-level.' },
              { criterion: 'Critical Thinking', score: '16/25', note: 'Limited analysis of leadership concepts.' },
              { criterion: 'Engagement', score: '13/20', note: 'No interaction with peers or questions.' },
              { criterion: 'Evidence', score: '12/15', note: 'No specific examples or citations.' },
              { criterion: 'Mechanics', score: '9/10', note: 'Clear and readable.' },
            ],
            strengths: [
              'Acknowledges key point about listening.',
              'Readable, concise writing.',
              'Connects to course concept broadly.',
            ],
            improvements: [
              'Include a concrete example from the article or class.',
              'Ask a question or respond to a peer to show engagement.',
              'Expand analysis beyond agreement to interpretation.',
            ],
            comments:
              'You identify an important leadership trait but stop short of explaining why it matters or how it applies in practice. Try referencing a specific moment from the article and pose a question to invite discussion.'
          },
        },
        'weak-short-answer': {
          label: 'Weak Short Answer (52%)',
          rubric: RUBRIC_TEMPLATES['short-answer'],
          studentWork:
            'The mitochondria is the brain of the cell because it controls energy and stuff. It tells the cell what to do.',
          feedback: {
            grade: '52%',
            summary: 'Incorrect core concept; needs accurate description of organelle functions.',
            breakdown: [
              { criterion: 'Accuracy', score: '16/40', note: 'Confuses mitochondria with nucleus.' },
              { criterion: 'Reasoning', score: '12/30', note: 'Minimal explanation or support.' },
              { criterion: 'Clarity', score: '16/20', note: 'Readable but vague.' },
              { criterion: 'Mechanics', score: '8/10', note: 'Minor grammar issues.' },
            ],
            strengths: [
              'Attempts to describe organelle role.',
              'Response is concise.',
            ],
            improvements: [
              'Correctly identify mitochondria as energy producers.',
              'Explain that the nucleus controls cell functions.',
              'Add a sentence explaining ATP production.',
            ],
            comments:
              'The main issue is accuracy: mitochondria generate energy, while the nucleus controls genetic information. Reframe the response around ATP production to earn more points.'
          },
        },
      };

      const GRADE_SCALES = {
        letter: 'Letter grades (A, A-, B+, ...).',
        percentage: 'Percentage from 0-100%.',
        'pass-fail': 'Pass or Fail only.',
        custom: 'Use the rubric to determine a custom scale.'
      };

      const TONE_INSTRUCTIONS = {
        encouraging: 'Use supportive language. Highlight positives before suggestions.',
        balanced: 'Use a balanced, professional tone with positives and improvements.',
        direct: 'Be concise and direct. Focus on action items.'
      };

      return {
        RUBRIC_TEMPLATES,
        DEMO_EXAMPLES,
        GRADE_SCALES,
        TONE_INSTRUCTIONS,
      };
    })();

    const State = (() => {
      const state = {
        apiKey: '',
        model: 'gpt-4o',
        history: [],
        darkMode: false,
        currentGrading: null,
      };
      const listeners = new Set();

      const getState = () => ({ ...state });
      const setState = (patch) => {
        Object.assign(state, patch);
        listeners.forEach((listener) => listener(getState()));
      };
      const subscribe = (listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      };

      return { getState, setState, subscribe };
    })();

    const Storage = (() => {
      const KEY = 'grade-assist-v2';
      const MAX_HISTORY = 100;

      const load = () => {
        try {
          const raw = localStorage.getItem(KEY);
          if (!raw) return {};
          return JSON.parse(raw);
        } catch (err) {
          return {};
        }
      };

      const save = (data) => {
        try {
          localStorage.setItem(KEY, JSON.stringify(data));
        } catch (err) {
          UI.toast('Storage is full. Unable to save more history.', 'warning');
        }
      };

      const setHistory = (history) => {
        const trimmed = history.slice(0, MAX_HISTORY);
        const existing = load();
        save({ ...existing, history: trimmed });
      };

      const setApiKey = (apiKey) => {
        const existing = load();
        save({ ...existing, apiKey });
      };

      const setDarkMode = (darkMode) => {
        const existing = load();
        save({ ...existing, darkMode });
      };

      const setModel = (model) => {
        const existing = load();
        save({ ...existing, model });
      };

      return {
        load,
        setHistory,
        setApiKey,
        setDarkMode,
        setModel,
      };
    })();

    const API = (() => {
      const buildPrompt = (rubric, tone, scale, studentWork) => {
        return `You are an expert educator. Grade the student work using the rubric and scale.\n\nRubric:\n${rubric}\n\nGrade scale: ${scale}.\nTone: ${tone}.\n\nReturn JSON with keys: grade, summary, breakdown (array of {criterion, score, note}), strengths (array), improvements (array), comments (string).\n\nStudent work:\n${studentWork}`;
      };

      const grade = async ({ apiKey, model, rubric, tone, scale, studentWork }) => {
        const prompt = buildPrompt(rubric, tone, scale, studentWork);
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: 'You are a grading assistant.' },
              { role: 'user', content: prompt },
            ],
            temperature: 0.2,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || 'API request failed');
        }

        const data = await response.json();
        const message = data.choices?.[0]?.message?.content || '';
        return message;
      };

      return { grade, buildPrompt };
    })();

    const Parser = (() => {
      const safeJsonParse = (text) => {
        try {
          return JSON.parse(text);
        } catch (err) {
          return null;
        }
      };

      const parse = (text) => {
        const json = safeJsonParse(text);
        if (json && json.grade) {
          return json;
        }
        return {
          grade: 'N/A',
          summary: 'Unable to parse response. Please review the raw output.',
          breakdown: [],
          strengths: [],
          improvements: [],
          comments: text.slice(0, 800),
        };
      };

      return { parse };
    })();

    const Sanitizer = (() => {
      const escapeHTML = (value) => {
        const map = {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#039;',
        };
        return String(value).replace(/[&<>"']/g, (m) => map[m]);
      };

      return { escapeHTML };
    })();

    const UI = (() => {
      const els = {};

      const cache = () => {
        const ids = [
          'apiKey', 'saveKey', 'demoSelect', 'loadDemo', 'modelSelect', 'toggleTheme',
          'toggleHistory', 'openSettings', 'templateSelect', 'customRubric', 'studentWork',
          'gradeButton', 'gradeScale', 'feedbackTone', 'overallGrade', 'overallSummary',
          'rubricBreakdown', 'strengthsList', 'improvementsList', 'detailedComments',
          'copyResults', 'historyPanel', 'closeHistory', 'historySearch', 'historyList',
          'clearHistory', 'exportHistory', 'statTotal', 'statWeek', 'statSaved',
          'settingsModal', 'closeSettings', 'toastContainer'
        ];
        ids.forEach((id) => {
          els[id] = document.getElementById(id);
        });
      };

      const setTheme = (dark) => {
        document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
      };

      const toast = (message, tone = 'info') => {
        const container = els.toastContainer;
        if (!container) return;
        const toastEl = document.createElement('div');
        toastEl.className = 'surface border rounded-2xl px-4 py-3 text-sm';
        toastEl.textContent = message;
        if (tone === 'warning') {
          toastEl.style.borderColor = '#f59e0b';
        }
        container.appendChild(toastEl);
        setTimeout(() => {
          toastEl.remove();
        }, 3000);
      };

      const renderBreakdown = (items) => {
        els.rubricBreakdown.textContent = '';
        items.forEach((item) => {
          const row = document.createElement('div');
          const title = document.createElement('div');
          const note = document.createElement('div');
          title.className = 'font-semibold';
          title.innerHTML = Sanitizer.escapeHTML(`${item.criterion}: ${item.score}`);
          note.className = 'subtext';
          note.innerHTML = Sanitizer.escapeHTML(item.note);
          row.appendChild(title);
          row.appendChild(note);
          els.rubricBreakdown.appendChild(row);
        });
      };

      const renderList = (el, items) => {
        el.textContent = '';
        items.forEach((item) => {
          const li = document.createElement('li');
          li.innerHTML = Sanitizer.escapeHTML(item);
          el.appendChild(li);
        });
      };

      const renderResults = (feedback) => {
        const safe = (value) => Sanitizer.escapeHTML(value || '');
        els.overallGrade.innerHTML = safe(feedback.grade || '—');
        els.overallSummary.innerHTML = safe(feedback.summary || '');
        renderBreakdown(feedback.breakdown || []);
        renderList(els.strengthsList, feedback.strengths || []);
        renderList(els.improvementsList, feedback.improvements || []);
        els.detailedComments.innerHTML = safe(feedback.comments || '');
      };

      const renderHistory = (history, filter = '') => {
        els.historyList.textContent = '';
        const search = filter.trim().toLowerCase();
        history
          .filter((item) =>
            !search ||
            item.title.toLowerCase().includes(search) ||
            item.feedback.summary.toLowerCase().includes(search)
          )
          .forEach((item) => {
            const card = document.createElement('div');
            card.className = 'surface border rounded-2xl p-4 space-y-2';
            const title = document.createElement('div');
            title.className = 'font-semibold';
            title.textContent = item.title;
            const meta = document.createElement('div');
            meta.className = 'text-xs subtext';
            meta.textContent = `${new Date(item.createdAt).toLocaleString()} • ${item.feedback.grade}`;
            const actions = document.createElement('div');
            actions.className = 'flex gap-2';
            const loadBtn = document.createElement('button');
            loadBtn.className = 'text-xs font-semibold underline';
            loadBtn.textContent = 'Load';
            loadBtn.setAttribute('aria-label', 'Load history item');
            loadBtn.addEventListener('click', () => Events.loadHistory(item.id));
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'text-xs font-semibold text-red-500 underline';
            deleteBtn.textContent = 'Delete';
            deleteBtn.setAttribute('aria-label', 'Delete history item');
            deleteBtn.addEventListener('click', () => Events.deleteHistory(item.id));
            actions.appendChild(loadBtn);
            actions.appendChild(deleteBtn);
            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(actions);
            els.historyList.appendChild(card);
          });
      };

      const updateStats = (history) => {
        const total = history.length;
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        const weekCount = history.filter((item) => item.createdAt >= weekAgo).length;
        const timeSaved = total * 12;
        els.statTotal.textContent = total;
        els.statWeek.textContent = weekCount;
        els.statSaved.textContent = `${timeSaved} min`;
      };

      const openHistory = () => {
        els.historyPanel.style.transform = 'translateX(0)';
        els.historyPanel.setAttribute('data-open', 'true');
      };

      const closeHistory = () => {
        els.historyPanel.style.transform = 'translateX(100%)';
        els.historyPanel.removeAttribute('data-open');
      };

      const openSettings = () => {
        els.settingsModal.classList.remove('hidden');
        els.settingsModal.classList.add('flex');
      };

      const closeSettings = () => {
        els.settingsModal.classList.add('hidden');
        els.settingsModal.classList.remove('flex');
      };

      return {
        cache,
        setTheme,
        toast,
        renderResults,
        renderHistory,
        updateStats,
        openHistory,
        closeHistory,
        openSettings,
        closeSettings,
      };
    })();

    const Events = (() => {
      const attach = () => {
        UI.cache();
        const els = document.getElementById('apiKey') ? {
          apiKey: document.getElementById('apiKey'),
          saveKey: document.getElementById('saveKey'),
          demoSelect: document.getElementById('demoSelect'),
          loadDemo: document.getElementById('loadDemo'),
          modelSelect: document.getElementById('modelSelect'),
          toggleTheme: document.getElementById('toggleTheme'),
          toggleHistory: document.getElementById('toggleHistory'),
          openSettings: document.getElementById('openSettings'),
          templateSelect: document.getElementById('templateSelect'),
          customRubric: document.getElementById('customRubric'),
          studentWork: document.getElementById('studentWork'),
          gradeButton: document.getElementById('gradeButton'),
          gradeScale: document.getElementById('gradeScale'),
          feedbackTone: document.getElementById('feedbackTone'),
          copyResults: document.getElementById('copyResults'),
          historySearch: document.getElementById('historySearch'),
          clearHistory: document.getElementById('clearHistory'),
          exportHistory: document.getElementById('exportHistory'),
          closeHistory: document.getElementById('closeHistory'),
          closeSettings: document.getElementById('closeSettings'),
        } : {};

        els.saveKey.addEventListener('click', () => {
          const key = els.apiKey.value.trim();
          State.setState({ apiKey: key });
          Storage.setApiKey(key);
          UI.toast(key ? 'API key saved.' : 'API key cleared.');
        });

        els.loadDemo.addEventListener('click', () => {
          const demoKey = els.demoSelect.value;
          if (!demoKey || !Config.DEMO_EXAMPLES[demoKey]) {
            UI.toast('Select a demo first.', 'warning');
            return;
          }
          const demo = Config.DEMO_EXAMPLES[demoKey];
          els.customRubric.value = demo.rubric;
          els.studentWork.value = demo.studentWork;
          State.setState({ currentGrading: demo.feedback });
          UI.renderResults(demo.feedback);
          UI.toast('Demo loaded.');
        });

        els.modelSelect.addEventListener('change', (event) => {
          State.setState({ model: event.target.value });
          Storage.setModel(event.target.value);
        });

        els.toggleTheme.addEventListener('click', () => {
          const { darkMode } = State.getState();
          const next = !darkMode;
          State.setState({ darkMode: next });
          Storage.setDarkMode(next);
          UI.setTheme(next);
        });

        els.toggleHistory.addEventListener('click', () => {
          const panel = document.getElementById('historyPanel');
          if (panel.getAttribute('data-open') === 'true') {
            UI.closeHistory();
          } else {
            UI.openHistory();
          }
        });

        els.openSettings.addEventListener('click', UI.openSettings);
        els.closeSettings.addEventListener('click', UI.closeSettings);
        els.closeHistory.addEventListener('click', UI.closeHistory);

        els.templateSelect.addEventListener('change', (event) => {
          const key = event.target.value;
          if (Config.RUBRIC_TEMPLATES[key]) {
            els.customRubric.value = Config.RUBRIC_TEMPLATES[key];
          }
        });

        els.gradeButton.addEventListener('click', async () => {
          const { apiKey, model } = State.getState();
          const rubric = els.customRubric.value.trim();
          const studentWork = els.studentWork.value.trim();
          const gradeScale = els.gradeScale.value;
          const tone = els.feedbackTone.value;

          if (!rubric || !studentWork) {
            UI.toast('Add a rubric and student work first.', 'warning');
            return;
          }

          if (!apiKey) {
            UI.toast('Add an API key to use live grading.', 'warning');
            return;
          }

          els.gradeButton.disabled = true;
          els.gradeButton.textContent = 'Grading...';

          try {
            const raw = await API.grade({
              apiKey,
              model,
              rubric,
              tone: Config.TONE_INSTRUCTIONS[tone],
              scale: Config.GRADE_SCALES[gradeScale],
              studentWork,
            });
            const parsed = Parser.parse(raw);
            State.setState({ currentGrading: parsed });
            UI.renderResults(parsed);
            addHistory(parsed, rubric, studentWork);
            UI.toast('Grading complete.');
          } catch (err) {
            UI.toast('Grading failed. Check your API key.', 'warning');
          } finally {
            els.gradeButton.disabled = false;
            els.gradeButton.textContent = 'Grade It';
          }
        });

        els.copyResults.addEventListener('click', () => {
          const { currentGrading } = State.getState();
          if (!currentGrading) {
            UI.toast('Run a grading first.', 'warning');
            return;
          }
          const text = formatFeedback(currentGrading);
          navigator.clipboard.writeText(text).then(() => {
            UI.toast('Feedback copied to clipboard.');
          });
        });

        els.historySearch.addEventListener('input', (event) => {
          const { history } = State.getState();
          UI.renderHistory(history, event.target.value);
        });

        els.clearHistory.addEventListener('click', () => {
          State.setState({ history: [] });
          Storage.setHistory([]);
          UI.renderHistory([]);
          UI.updateStats([]);
          UI.toast('History cleared.');
        });

        els.exportHistory.addEventListener('click', () => {
          const { history } = State.getState();
          const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'grade-assist-history.json';
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(url);
          UI.toast('History exported.');
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            UI.closeSettings();
            UI.closeHistory();
          }
        });
      };

      const addHistory = (feedback, rubric, studentWork) => {
        const { history } = State.getState();
        const entry = {
          id: crypto.randomUUID(),
          title: studentWork.slice(0, 48) || 'Untitled submission',
          rubric,
          studentWork,
          feedback,
          createdAt: Date.now(),
        };
        const next = [entry, ...history];
        State.setState({ history: next });
        Storage.setHistory(next);
        UI.renderHistory(next);
        UI.updateStats(next);
      };

      const loadHistory = (id) => {
        const { history } = State.getState();
        const item = history.find((entry) => entry.id === id);
        if (!item) return;
        document.getElementById('customRubric').value = item.rubric;
        document.getElementById('studentWork').value = item.studentWork;
        UI.renderResults(item.feedback);
        State.setState({ currentGrading: item.feedback });
        UI.toast('History loaded.');
      };

      const deleteHistory = (id) => {
        const { history } = State.getState();
        const next = history.filter((entry) => entry.id !== id);
        State.setState({ history: next });
        Storage.setHistory(next);
        UI.renderHistory(next);
        UI.updateStats(next);
      };

      const formatFeedback = (feedback) => {
        const parts = [
          `Overall Grade: ${feedback.grade}`,
          `Summary: ${feedback.summary}`,
          '',
          'Rubric Breakdown:',
          ...feedback.breakdown.map((item) => `- ${item.criterion}: ${item.score} (${item.note})`),
          '',
          'Strengths:',
          ...feedback.strengths.map((item) => `- ${item}`),
          '',
          'Improvements:',
          ...feedback.improvements.map((item) => `- ${item}`),
          '',
          'Detailed Comments:',
          feedback.comments,
        ];
        return parts.join('\n');
      };

      return { attach, loadHistory, deleteHistory };
    })();

    const Init = (() => {
      const bootstrap = () => {
        UI.cache();
        const stored = Storage.load();
        State.setState({
          apiKey: stored.apiKey || '',
          model: stored.model || 'gpt-4o',
          history: stored.history || [],
          darkMode: stored.darkMode || false,
        });

        const els = {
          apiKey: document.getElementById('apiKey'),
          modelSelect: document.getElementById('modelSelect'),
        };

        els.apiKey.value = State.getState().apiKey || '';
        els.modelSelect.value = State.getState().model;

        UI.setTheme(State.getState().darkMode);
        UI.renderHistory(State.getState().history);
        UI.updateStats(State.getState().history);

        Events.attach();

        const demoKeys = Object.keys(Config.DEMO_EXAMPLES);
        if (demoKeys.length) {
          const demo = Config.DEMO_EXAMPLES[demoKeys[0]];
          UI.renderResults(demo.feedback);
          State.setState({ currentGrading: demo.feedback });
        }
      };

      return { bootstrap };
    })();

    return { Init };
  })();

  document.addEventListener('DOMContentLoaded', () => {
    GradeAssist.Init.bootstrap();
  });
})();
