import React, {useRef, useState} from 'react';
import {Mic, MicOff, Send, Volume2, VolumeX} from 'lucide-react';
import {generatePlantCareReply} from '../utils/healthEngine';
import type {ChatMessage, Language, PlantProfile, SensorReadings} from '../types/agrosmart';

interface CareAssistantViewProps {
  plant: PlantProfile;
  readings: SensorReadings;
  language: Language;
}

const POPULAR_QUESTIONS: Record<Language, string[]> = {
  en: [
    'Why are my plant leaves turning yellow?',
    'How often should I water this plant?',
    'How much sunlight does this plant need?',
    'What soil pH and NPK fertilizer works best?',
    'How do I remove white powdery coating on leaves?',
  ],
  hi: [
    'मेरे पौधे की पत्तियाँ पीली क्यों हो रही हैं?',
    'इस पौधे को कितनी बार पानी देना चाहिए?',
    'इस पौधे को कितनी धूप चाहिए?',
    'सबसे अच्छा मिट्टी pH और NPK खाद क्या है?',
    'पत्तियों पर सफेद पाउडर जैसी परत कैसे हटाएं?',
  ],
};

export const CareAssistantView: React.FC<CareAssistantViewProps> = ({
  plant,
  readings,
  language,
}) => {
  const [replyLang, setReplyLang] = useState<Language>(language);
  const [voiceOutput, setVoiceOutput] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      text: `Hello! I am watching ${plant.icon} ${plant.name} (${readings.moisture}% moisture, ${readings.temperature.toFixed(1)}°C, pH ${readings.soilPh.toFixed(1)}). Tap a popular question below or ask your own plant care question.`,
      timestamp: 'Now',
    },
  ]);

  const recognitionRef = useRef<{stop: () => void} | null>(null);

  const speakText = (text: string, langCode: Language) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode === 'hi' ? 'hi-IN' : 'en-IN';
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);
  };

  const submitQuestion = (questionText: string) => {
    const clean = questionText.trim();
    if (!clean) return;

    const nowLabel = new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      timestamp: nowLabel,
    };

    const replyText = generatePlantCareReply(clean, plant, readings, replyLang);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: replyText,
      timestamp: nowLabel,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');

    if (voiceOutput) {
      speakText(replyText, replyLang);
    }
  };

  const handleVoiceMic = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: {results: ArrayLike<ArrayLike<{transcript: string}>>}) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: {results: ArrayLike<ArrayLike<{transcript: string}>>}) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceNote('Speech-to-Text microphone is not supported in this browser; type your question below.');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = replyLang === 'hi' ? 'hi-IN' : 'en-IN';
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript;
      if (transcript) {
        submitQuestion(transcript);
      }
    };
    rec.onerror = () => {
      setIsListening(false);
      setVoiceNote('Microphone access denied or unavailable.');
    };
    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
    setVoiceNote(null);
    setIsListening(true);
    rec.start();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Plant Care Assistant
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Interactive plant diagnostics grounded in {plant.icon} {plant.name} thresholds and live sensor readings.
          </p>
        </div>

        {/* Reply Language & Spoken Replies Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-900/70 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Reply Language:</span>
            <select
              value={replyLang}
              onChange={(e) => setReplyLang(e.target.value as Language)}
              className="bg-transparent font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-white dark:bg-[#0a1711]">
                English
              </option>
              <option value="hi" className="bg-white dark:bg-[#0a1711]">
                Hindi (हिन्दी)
              </option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              const next = !voiceOutput;
              setVoiceOutput(next);
              if (!next && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              voiceOutput
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-[#0b1611] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900/70'
            }`}
          >
            {voiceOutput ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            Spoken Replies: {voiceOutput ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Popular Beginner Questions Chips */}
      <div className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-4 space-y-2.5">
        <span className="block text-xs font-mono font-semibold text-slate-500 dark:text-emerald-400/80 uppercase">
          Popular Beginner Questions
        </span>
        <div className="flex flex-wrap gap-2">
          {POPULAR_QUESTIONS[replyLang].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => submitQuestion(q)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25 transition-colors cursor-pointer text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation Panel */}
      <div className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 flex flex-col h-[460px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-[#07110c] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-emerald-950/80'
                }`}
              >
                <p>{msg.text}</p>
                <div className="mt-1.5 flex items-center justify-between gap-4 text-[10px] opacity-70 font-mono">
                  <span>{msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => speakText(msg.text, replyLang)}
                      className="inline-flex items-center gap-1 hover:opacity-100 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Listen
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {voiceNote && (
          <div className="px-4 py-2 text-xs text-amber-700 dark:text-amber-300 bg-amber-500/10 border-t border-amber-500/20">
            {voiceNote}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuestion(input);
          }}
          className="p-3.5 border-t border-slate-200 dark:border-emerald-950/80 bg-slate-50 dark:bg-[#07110c] flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={handleVoiceMic}
            title="Voice Speech-to-Text"
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
              isListening
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white dark:bg-[#0b1611] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-emerald-900/70 hover:border-emerald-500'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              replyLang === 'hi'
                ? `${plant.name} के बारे में पूछें (जैसे: पत्तियाँ पीली क्यों हैं?)...`
                : `Ask about ${plant.name} leaves, watering, pH, or pests...`
            }
            className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
          />

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};
