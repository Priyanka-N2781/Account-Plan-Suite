export class SpeechEngine {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.recognition = null;
    this.isListening = false;
    this.voiceActive = false; // Whether spoken voice feedback is enabled
    this.currentUtterance = null;

    // Check for SpeechRecognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.lang = 'en-US';
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 1;
    }
  }

  // Speak text using SpeechSynthesis
  speak(text, onStartCallback = null, onEndCallback = null) {
    if (!this.synthesis || !this.voiceActive) return;

    this.stopSpeaking();

    // Remove markdown symbols from speech
    const cleanText = text
      .replace(/\*\*/g, '')
      .replace(/•/g, '')
      .replace(/#/g, '')
      .replace(/\*/g, '');

    this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
    
    // Choose a premium sounding voice if available
    const voices = this.synthesis.getVoices();
    const naturalVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Natural') || v.lang === 'en-US');
    if (naturalVoice) {
      this.currentUtterance.voice = naturalVoice;
    }

    if (onStartCallback) this.currentUtterance.onstart = onStartCallback;
    if (onEndCallback) this.currentUtterance.onend = onEndCallback;

    this.synthesis.speak(this.currentUtterance);
  }

  stopSpeaking() {
    if (this.synthesis && this.synthesis.speaking) {
      this.synthesis.cancel();
    }
  }

  toggleVoiceFeedback() {
    this.voiceActive = !this.voiceActive;
    if (!this.voiceActive) {
      this.stopSpeaking();
    }
    return this.voiceActive;
  }

  // Speech-to-Text Recognition
  startListening(onStart, onResult, onEnd, onError) {
    if (!this.recognition) {
      if (onError) onError('Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
      return;
    }

    if (this.isListening) {
      this.stopListening();
      return;
    }

    this.recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };

    this.recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      if (onResult) onResult(speechToText);
    };

    this.recognition.onerror = (event) => {
      if (onError) onError(event.error);
      this.stopListening();
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    this.recognition.start();
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }
}
