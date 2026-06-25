import { AgentStateManager, STATES } from './agentState.js';
import { SpeechEngine } from './speech.js';

// Instantiate managers
const stateManager = new AgentStateManager();
const speechEngine = new SpeechEngine();

// DOM Selection
const chatMessagesContainer = document.getElementById('chat-messages-container');
const chatTextInput = document.getElementById('chat-text-input');
const chatSendBtn = document.getElementById('chat-send-btn');
const micToggleBtn = document.getElementById('mic-toggle-btn');
const voiceWaves = document.getElementById('voice-waves');

const voiceTtsToggle = document.getElementById('voice-tts-toggle');
const personaForce = document.getElementById('persona-force');
const detectedPersonaLabel = document.getElementById('detected-persona-label');
const currentStateLabel = document.getElementById('current-state-label');

const documentEmptyState = document.getElementById('document-empty-state');
const documentPlanSections = document.getElementById('document-plan-sections');
const copyPlanBtn = document.getElementById('copy-plan-btn');
const downloadPlanBtn = document.getElementById('download-plan-btn');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');

const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key-btn');

let activeConflict = null;

// API Key Logic
const savedKey = localStorage.getItem('gemini_api_key');
if (savedKey) {
  apiKeyInput.value = savedKey;
}

saveApiKeyBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  if (key) {
    localStorage.setItem('gemini_api_key', key);
    showToast('API Key saved securely.');
  } else {
    localStorage.removeItem('gemini_api_key');
    showToast('API Key cleared.');
  }
});

// Update State visualizer classes in the header badge
function updateStateVisualizer(state) {
  const stateLabels = {
    [STATES.GREETING]: 'State 1: Greeting',
    [STATES.GATHERING]: 'State 2: Requisite Gathering',
    [STATES.RESEARCH]: 'State 3: Research & Synthesis',
    [STATES.DRAFT]: 'State 4: Draft Account Plan',
    [STATES.EDITING]: 'State 5: Iterative Editing'
  };
  currentStateLabel.textContent = stateLabels[state] || 'Running';
}

// Appends message bubbles to the chat log
function appendMessage(sender, text) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'message-bubble';
  bubbleDiv.innerHTML = text.replace(/\n/g, '<br>');
  msgDiv.appendChild(bubbleDiv);
  
  const infoDiv = document.createElement('div');
  infoDiv.className = 'message-info';
  const now = new Date();
  infoDiv.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  msgDiv.appendChild(infoDiv);

  chatMessagesContainer.appendChild(msgDiv);
  chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// Logs state operations to developer console (internal workings)
function appendLog(type, text) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  console.log(`[${timeStr}] [${type.toUpperCase()}] ${text}`);
}

// Shows/hides typing bubble
let typingBubble = null;
function showTypingIndicator() {
  if (typingBubble) return;
  typingBubble = document.createElement('div');
  typingBubble.className = 'message assistant';
  
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble typing-indicator';
  bubble.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  
  typingBubble.appendChild(bubble);
  chatMessagesContainer.appendChild(typingBubble);
  chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

function hideTypingIndicator() {
  if (typingBubble) {
    typingBubble.remove();
    typingBubble = null;
  }
}

// Shows Toast Notification
function showToast(text, isError = false) {
  toastText.textContent = text;
  if (isError) {
    toast.style.borderColor = 'rgba(239, 68, 68, 0.3)';
    toast.style.color = 'var(--danger)';
  } else {
    toast.style.borderColor = 'rgba(16, 185, 129, 0.3)';
    toast.style.color = 'var(--success)';
  }
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// Web Speech: Text-to-Speech config toggle
voiceTtsToggle.addEventListener('click', () => {
  const active = speechEngine.toggleVoiceFeedback();
  if (active) {
    voiceTtsToggle.innerHTML = `
      <svg style="width:16px;height:16px;fill:currentColor;margin-right:6px;" viewBox="0 0 24 24">
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
      </svg>
      Voice Feedback: On
    `;
    voiceTtsToggle.style.borderColor = 'rgba(6, 182, 212, 0.4)';
    voiceTtsToggle.style.color = 'var(--accent-secondary)';
    showToast('Voice readback enabled.');
    // Trigger speech on last message
    const lastMsg = stateManager.conversationHistory.filter(h => h.sender === 'assistant').pop();
    if (lastMsg) {
      speechEngine.speak(lastMsg.text);
    }
  } else {
    voiceTtsToggle.innerHTML = `
      <svg style="width:16px;height:16px;fill:currentColor;margin-right:6px;" viewBox="0 0 24 24">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
      </svg>
      Voice Feedback: Off
    `;
    voiceTtsToggle.style.borderColor = 'var(--glass-border)';
    voiceTtsToggle.style.color = 'var(--text-primary)';
    showToast('Voice feedback muted.');
  }
});

// Web Speech: Speech Recognition (Speech-to-Text) toggle
micToggleBtn.addEventListener('click', () => {
  speechEngine.startListening(
    // onStart
    () => {
      micToggleBtn.classList.add('active');
      voiceWaves.classList.add('active');
    },
    // onResult
    (text) => {
      chatTextInput.value = text;
      showToast('Speech recognized.');
    },
    // onEnd
    () => {
      micToggleBtn.classList.remove('active');
      voiceWaves.classList.remove('active');
    },
    // onError
    (err) => {
      console.error('Speech error:', err);
      showToast(err, true);
    }
  );
});

// Process main text submission
async function handleSend() {
  const text = chatTextInput.value.trim();
  if (!text) return;

  chatTextInput.value = '';
  appendMessage('user', text);

  // Disable UI inputs temporarily
  chatTextInput.disabled = true;
  chatSendBtn.disabled = true;
  showTypingIndicator();

  // Call state machine processing
  const forceVal = personaForce.value;
  try {
    const result = await stateManager.processInput(text, forceVal);
    
    // Simulate thinking delay to build "agentic search feel"
    const delay = result.logs.length > 0 ? 1000 : 400;
    
    setTimeout(() => {
      hideTypingIndicator();
      
      // Update UI variables
      detectedPersonaLabel.textContent = `Persona: ${result.persona}`;
      updateStateVisualizer(result.state);
      
      // Output assistant response
      appendMessage('assistant', result.response);
      speechEngine.speak(result.response);
      
      // Print logs sequentially for immersive effect
      if (result.logs && result.logs.length > 0) {
        result.logs.forEach((log, index) => {
          setTimeout(() => {
            appendLog(log.type, log.text);
          }, index * 400); // 400ms stagger between logs
        });
      }

      // If in research state, render conflict resolution card in chat stream
      if (result.conflict) {
        activeConflict = result.conflict;
        setTimeout(() => {
          appendConflictMessage(activeConflict);
        }, result.logs.length * 400 + 300);
      }

      // If account plan was generated, render it
      if (result.accountPlan) {
        renderAccountPlan(result.accountPlan);
        
        if (result.stateAdvance && result.state === STATES.DRAFT) {
          setTimeout(() => {
            showToast('Account Plan compiled successfully!');
          }, 800);
        }
      }

      // Check if we did a conversational update in editing state, and flash that section
      if (result.state === STATES.EDITING && text.toLowerCase().includes('update')) {
        highlightUpdatedSection(text);
      }

      // Re-enable inputs
      chatTextInput.disabled = false;
      chatSendBtn.disabled = false;
      chatTextInput.focus();

    }, delay);

  } catch (err) {
    console.error(err);
    hideTypingIndicator();
    appendMessage('assistant', 'Sorry, I encountered an internal error. Let\'s continue our session.');
    chatTextInput.disabled = false;
    chatSendBtn.disabled = false;
  }
}

// Send event listeners
chatSendBtn.addEventListener('click', handleSend);
chatTextInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSend();
  }
});

// Render conflict resolution card inside the chat stream
function appendConflictMessage(conflict) {
  const msgDiv = document.createElement('div');
  msgDiv.className = 'message assistant conflict-message-bubble';
  msgDiv.style.alignSelf = 'flex-start';
  msgDiv.style.maxWidth = '85%';
  msgDiv.style.animation = 'slide-in 0.25s cubic-bezier(0.4, 0, 0.2, 1)';
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'message-bubble';
  bubbleDiv.style.border = '1px solid rgba(245, 158, 11, 0.4)';
  bubbleDiv.style.background = 'rgba(245, 158, 11, 0.08)';
  bubbleDiv.style.padding = '16px';
  bubbleDiv.style.borderRadius = 'var(--radius-md)';
  bubbleDiv.style.borderBottomLeftRadius = '4px';
  
  const headerDiv = document.createElement('div');
  headerDiv.style.display = 'flex';
  headerDiv.style.alignItems = 'center';
  headerDiv.style.gap = '8px';
  headerDiv.style.fontWeight = '600';
  headerDiv.style.fontSize = '0.88rem';
  headerDiv.style.color = 'var(--warning)';
  headerDiv.style.marginBottom = '8px';
  headerDiv.innerHTML = `
    <svg style="width: 18px; height: 18px; fill: currentColor;" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
    <span>${conflict.title}</span>
  `;
  bubbleDiv.appendChild(headerDiv);

  const descDiv = document.createElement('div');
  descDiv.style.fontSize = '0.82rem';
  descDiv.style.color = 'var(--text-primary)';
  descDiv.style.marginBottom = '12px';
  descDiv.style.lineHeight = '1.45';
  descDiv.textContent = conflict.description;
  bubbleDiv.appendChild(descDiv);

  const actionsDiv = document.createElement('div');
  actionsDiv.style.display = 'flex';
  actionsDiv.style.flexDirection = 'column';
  actionsDiv.style.gap = '8px';

  conflict.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'conflict-btn';
    btn.style.width = '100%';
    btn.style.textAlign = 'left';
    btn.style.padding = '10px 14px';
    btn.style.borderRadius = 'var(--radius-sm)';
    btn.style.background = 'rgba(255, 255, 255, 0.05)';
    btn.style.border = '1px solid rgba(255, 255, 255, 0.1)';
    btn.style.color = 'var(--text-primary)';
    btn.style.fontSize = '0.8rem';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all var(--transition-fast)';
    btn.style.lineHeight = '1.3';
    btn.textContent = `${idx + 1}. ${opt.label}`;

    btn.addEventListener('click', () => {
      // Disable buttons
      const buttons = actionsDiv.querySelectorAll('.conflict-btn');
      buttons.forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = 'none';
        b.style.opacity = '0.5';
      });
      btn.style.opacity = '1';
      btn.style.background = 'var(--warning)';
      btn.style.color = '#000';
      btn.style.borderColor = 'var(--warning)';

      // Trigger resolution in chat
      chatTextInput.value = `Option ${idx + 1}`;
      handleSend();
    });

    actionsDiv.appendChild(btn);
  });
  
  bubbleDiv.appendChild(actionsDiv);
  msgDiv.appendChild(bubbleDiv);

  const infoDiv = document.createElement('div');
  infoDiv.className = 'message-info';
  const now = new Date();
  infoDiv.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  msgDiv.appendChild(infoDiv);

  chatMessagesContainer.appendChild(msgDiv);
  chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// Renders the editable Account Plan sections
function renderAccountPlan(plan) {
  documentEmptyState.style.display = 'none';
  documentPlanSections.innerHTML = '';
  documentPlanSections.style.display = 'block';

  plan.sections.forEach(sec => {
    const secDiv = document.createElement('div');
    secDiv.className = 'plan-section';
    secDiv.id = `plan-sec-${sec.id}`;

    // Section Header row
    const hdrDiv = document.createElement('div');
    hdrDiv.className = 'section-hdr';
    
    const titleDiv = document.createElement('div');
    titleDiv.className = 'section-title';
    
    const numSpan = document.createElement('span');
    numSpan.className = 'section-num';
    numSpan.textContent = sec.title.split('.')[0] || '§';
    
    const titleH3 = document.createElement('h3');
    titleH3.textContent = sec.title.replace(/^\d+\.\s*/, '');
    
    titleDiv.appendChild(numSpan);
    titleDiv.appendChild(titleH3);

    // Audio synthesis button
    const audioBtn = document.createElement('button');
    audioBtn.className = 'voice-play-btn';
    audioBtn.title = 'Speak section';
    audioBtn.innerHTML = `
      <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
      </svg>
    `;
    audioBtn.addEventListener('click', () => {
      speechEngine.stopSpeaking();
      const prevActive = speechEngine.voiceActive;
      speechEngine.voiceActive = true;
      speechEngine.speak(sec.content);
      speechEngine.voiceActive = prevActive;
      showToast(`Speaking: ${sec.title}`);
    });
    titleDiv.appendChild(audioBtn);

    hdrDiv.appendChild(titleDiv);

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-section-btn';
    editBtn.title = 'Edit section content';
    editBtn.innerHTML = `
      <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
      </svg>
    `;
    hdrDiv.appendChild(editBtn);

    secDiv.appendChild(hdrDiv);

    // Text Content
    const contentP = document.createElement('div');
    contentP.className = 'section-content';
    contentP.textContent = sec.content;
    secDiv.appendChild(contentP);

    // Inline Editor Form
    const editorDiv = document.createElement('div');
    editorDiv.className = 'section-editor';
    
    const textarea = document.createElement('textarea');
    textarea.className = 'editor-textarea';
    textarea.value = sec.content;
    editorDiv.appendChild(textarea);

    const btnRow = document.createElement('div');
    btnRow.className = 'editor-btn-row';
    
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'cancel-btn';
    cancelBtn.textContent = 'Cancel';
    
    const saveBtn = document.createElement('button');
    saveBtn.className = 'save-btn';
    saveBtn.textContent = 'Save Changes';

    btnRow.appendChild(cancelBtn);
    btnRow.appendChild(saveBtn);
    editorDiv.appendChild(btnRow);
    secDiv.appendChild(editorDiv);

    documentPlanSections.appendChild(secDiv);

    // Bind In-Place Editor toggling events
    editBtn.addEventListener('click', () => {
      contentP.style.display = 'none';
      editorDiv.classList.add('active');
      textarea.focus();
    });

    cancelBtn.addEventListener('click', () => {
      textarea.value = sec.content; // revert
      editorDiv.classList.remove('active');
      contentP.style.display = 'block';
    });

    saveBtn.addEventListener('click', () => {
      const newVal = textarea.value.trim();
      if (newVal) {
        stateManager.manualSaveSection(sec.id, newVal);
        sec.content = newVal;
        contentP.textContent = newVal;
        appendLog('success', `Manually edited and updated section "${sec.title.split('.')[1].trim()}"`);
        showToast('Section saved!');
      }
      editorDiv.classList.remove('active');
      contentP.style.display = 'block';
    });
  });
}

// Identifies which section was conversational-updated and flashes it visually
function highlightUpdatedSection(inputText) {
  const lower = inputText.toLowerCase();
  let targetId = '';
  if (lower.includes('executive') || lower.includes('summary') || lower.includes('overview') || lower.includes('section 1')) {
    targetId = 'plan-sec-summary';
  } else if (lower.includes('priorities') || lower.includes('pain') || lower.includes('section 2')) {
    targetId = 'plan-sec-priorities';
  } else if (lower.includes('competition') || lower.includes('competitors') || lower.includes('landscape') || lower.includes('section 3')) {
    targetId = 'plan-sec-competition';
  } else if (lower.includes('value') || lower.includes('proposition') || lower.includes('pitch') || lower.includes('section 4')) {
    targetId = 'plan-sec-valueprop';
  } else if (lower.includes('actionable') || lower.includes('steps') || lower.includes('engagement') || lower.includes('section 5')) {
    targetId = 'plan-sec-nextsteps';
  }

  if (targetId) {
    const el = document.getElementById(targetId);
    if (el) {
      el.classList.add('highlight-flash');
      setTimeout(() => {
        el.classList.remove('highlight-flash');
      }, 2000);
      
      // Smooth scroll target section into viewport
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

// Copy plain-text button action
copyPlanBtn.addEventListener('click', () => {
  if (!stateManager.accountPlan) {
    showToast('Generate a plan first!', true);
    return;
  }
  
  let outputText = '# Prospect Account Plan\n\n';
  stateManager.accountPlan.sections.forEach(s => {
    outputText += `## ${s.title}\n${s.content}\n\n`;
  });

  navigator.clipboard.writeText(outputText)
    .then(() => showToast('Plan copied to clipboard!'))
    .catch(() => showToast('Failed to copy text', true));
});

// Download plan JSON file action
downloadPlanBtn.addEventListener('click', () => {
  if (!stateManager.accountPlan) {
    showToast('Generate a plan first!', true);
    return;
  }

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(stateManager.accountPlan, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `Account_Plan_${stateManager.companyName.replace(/\s+/g, '_')}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showToast('Account Plan downloaded.');
});

// Reset visualizer on load
updateStateVisualizer(STATES.GREETING);
appendLog('success', 'Ready to begin discovery. Please type a target company name.');
