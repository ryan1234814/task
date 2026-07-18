'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import './terminal.css';

// ─── Types ──────────────────────────────────────────────

export interface TerminalLine {
  type: 'command' | 'output' | 'success' | 'warning' | 'error' | 'info' | 'blank' | 'prompt' | 'filename';
  text: string;
  delay?: number;
  speed?: number;
}

export interface CommandEntry {
  /** The command keyword (e.g. "help") */
  command: string;
  /** Description shown in the help list */
  description: string;
  /** Handler: receives args, returns lines to display */
  handler: (args: string[]) => TerminalLine[];
}

interface TerminalProps {
  lines: TerminalLine[];
  typingSpeed?: number;
  lineDelay?: number;
  title?: string;
  onComplete?: () => void;
  className?: string;
  autoStart?: boolean;
  /** Enable interactive mode so users can type commands after auto-play */
  interactive?: boolean;
  /** Custom command map. Defaults to EduManage commands if omitted. */
  commands?: CommandEntry[];
}

interface RenderedLine {
  id: number;
  type: TerminalLine['type'];
  text: string;
  fullText: string;
  isTyping: boolean;
  isComplete: boolean;
  delay: number;
  speed: number;
}

// ─── Default EduManage Commands ─────────────────────────

function getDefaultCommands(): CommandEntry[] {
  return [
    {
      command: 'help',
      description: 'Show available commands',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Available Commands' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  help       Show this help menu' },
        { type: 'output', text: '  about      About EduManage Pro' },
        { type: 'output', text: '  stats      Platform statistics' },
        { type: 'output', text: '  students   Student enrollment data' },
        { type: 'output', text: '  courses    Available courses' },
        { type: 'output', text: '  attendance Attendance overview' },
        { type: 'output', text: '  analytics  Performance metrics' },
        { type: 'output', text: '  ai-tools   AI-powered features' },
        { type: 'output', text: '  clear      Clear terminal' },
        { type: 'output', text: '  version    Show version info' },
        { type: 'blank', text: '' },
        { type: 'output', text: '  Tip: Try "stats" or "students" first!' },
      ],
    },
    {
      command: 'about',
      description: 'About EduManage Pro',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  EduManage Pro v2.0' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  India\'s premium education management platform' },
        { type: 'output', text: '  Built with Next.js 16, TypeScript, and AI' },
        { type: 'output', text: '  Empowering 500+ institutions nationwide' },
        { type: 'output', text: '  Features: AI tools, analytics, attendance,' },
        { type: 'output', text: '  scheduling, communication, and more.' },
      ],
    },
    {
      command: 'stats',
      description: 'Platform statistics',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Platform Stats' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  Total Students  : 1,284' },
        { type: 'output', text: '  Active Courses  : 24' },
        { type: 'output', text: '  Active Batches  : 48' },
        { type: 'output', text: '  Tests Created   : 186' },
        { type: 'output', text: '  AI Tests Gen.   : 342' },
        { type: 'output', text: '  Avg Attendance  : 87%' },
        { type: 'output', text: '  Fee Collection  : 92%' },
        { type: 'output', text: '  Study Materials : 1,240+' },
      ],
    },
    {
      command: 'students',
      description: 'Student enrollment data',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Student Overview' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  JEE Advanced  : 342 students (3 batches)' },
        { type: 'output', text: '  NEET UG       : 418 students (4 batches)' },
        { type: 'output', text: '  Foundation    : 295 students (5 batches)' },
        { type: 'output', text: '  CBSE Board    : 229 students (2 batches)' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  Total         : 1,284 students' },
        { type: 'blank', text: '' },
        { type: 'info', text: '  Run "attendance" for attendance breakdown' },
      ],
    },
    {
      command: 'courses',
      description: 'Available courses',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Course Catalog' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  1. JEE Advanced 2026       ₹85,000' },
        { type: 'output', text: '  2. NEET UG 2026            ₹75,000' },
        { type: 'output', text: '  3. Foundation (9-10)       ₹45,000' },
        { type: 'output', text: '  4. CBSE Board (11-12)      ₹55,000' },
        { type: 'output', text: '  5. Olympiad Prep            ₹35,000' },
        { type: 'output', text: '  6. Spoken English           ₹25,000' },
        { type: 'blank', text: '' },
        { type: 'output', text: '  All courses include AI-powered study tools' },
      ],
    },
    {
      command: 'attendance',
      description: 'Attendance overview',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Attendance Report' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  Batch A1 (JEE)     : 96%  ✦ Excellent' },
        { type: 'output', text: '  Batch A2 (JEE)     : 91%  ✦ Great' },
        { type: 'output', text: '  Batch B1 (NEET)    : 92%  ✦ Great' },
        { type: 'output', text: '  Batch B2 (NEET)    : 88%  ✦ Good' },
        { type: 'output', text: '  Batch C1 (Found.)  : 95%  ✦ Excellent' },
        { type: 'output', text: '  Batch C2 (Found.)  : 78%  ⚠ Needs attention' },
        { type: 'output', text: '  Batch D1 (CBSE)    : 68%  ⚠ Needs attention' },
        { type: 'blank', text: '' },
        { type: 'warning', text: '  2 batches flagged — review required' },
      ],
    },
    {
      command: 'analytics',
      description: 'Performance metrics',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  Analytics Dashboard' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  Overall Avg Score : 74%' },
        { type: 'output', text: '  Highest Subject   : Mathematics (91%)' },
        { type: 'output', text: '  Needs Improvement : Chemistry (72%)' },
        { type: 'output', text: '  Test Completion   : 94%' },
        { type: 'output', text: '  Avg Response Time : 38 min' },
        { type: 'output', text: '  Top Performer     : Rahul Sharma (98.5%)' },
        { type: 'blank', text: '' },
        { type: 'info', text: '  📈 Performance up 12% this quarter' },
      ],
    },
    {
      command: 'ai-tools',
      description: 'AI-powered features',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  AI Tools Suite' },
        { type: 'output', text: '  ────────────────────────────────' },
        { type: 'output', text: '  🤖 AI Test Generator' },
        { type: 'output', text: '     Generate MCQs from uploaded PDFs' },
        { type: 'output', text: '  🧠 AI Evaluation Engine' },
        { type: 'output', text: '     Auto-grade subjective answers' },
        { type: 'output', text: '  📅 Smart Study Planner' },
        { type: 'output', text: '     Personalized schedule optimization' },
        { type: 'output', text: '  📊 SWOT Analysis Engine' },
        { type: 'output', text: '     Batch-wise strength/weakness analysis' },
        { type: 'blank', text: '' },
        { type: 'output', text: '  All tools available in the dashboard →' },
      ],
    },
    {
      command: 'version',
      description: 'Show version info',
      handler: () => [
        { type: 'output', text: '' },
        { type: 'success', text: '  EduManage Pro v2.0.0' },
        { type: 'output', text: '  Build     : 2026-07-18' },
        { type: 'output', text: '  Engine    : Next.js 16 + React 19' },
        { type: 'output', text: '  Database  : PostgreSQL 16' },
        { type: 'output', text: '  AI Engine : Gemini Pro + GPT-4o' },
        { type: 'output', text: '  License   : MIT' },
      ],
    },
  ];
}

// ─── Component ──────────────────────────────────────────

export default function Terminal({
  lines,
  typingSpeed = 25,
  lineDelay = 300,
  title = 'bash — terminal',
  onComplete,
  className = '',
  autoStart = true,
  interactive = false,
  commands: customCommands,
}: TerminalProps) {
  const [renderedLines, setRenderedLines] = useState<RenderedLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(!autoStart);
  const [showCursor, setShowCursor] = useState(true);
  const [cursorLineIndex, setCursorLineIndex] = useState(0);
  const [cursorCharIndex, setCursorCharIndex] = useState(0);
  const [mode, setMode] = useState<'typing' | 'interactive' | 'executing'>(
    autoStart ? 'typing' : 'interactive'
  );
  const [inputBuffer, setInputBuffer] = useState('');
  const [nextLineId, setNextLineId] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const isFocusedRef = useRef(false);
  const commandMap = useRef<Map<string, CommandEntry>>(new Map());

  // Build command map
  useEffect(() => {
    const entries = customCommands ?? getDefaultCommands();
    const map = new Map<string, CommandEntry>();
    entries.forEach(e => map.set(e.command.toLowerCase(), e));
    commandMap.current = map;
    setNextLineId(lines.length + 1);
  }, [customCommands, lines.length]);

  // Auto-scroll
  useEffect(() => {
    if (containerRef.current) {
      requestAnimationFrame(() => {
        containerRef.current!.scrollTop = containerRef.current!.scrollHeight;
      });
    }
  }, [renderedLines, inputBuffer, mode]);

  // ── Typing engine ──
  useEffect(() => {
    if (!autoStart || mode !== 'typing' || lines.length === 0) return;

    const currentLine = lines[currentLineIndex];
    if (!currentLine) {
      setIsComplete(true);
      setMode(interactive ? 'interactive' : 'typing');
      onComplete?.();
      return;
    }

    const delay = currentLine.delay ?? lineDelay;
    const speed = currentLine.speed ?? typingSpeed;
    const isBlankOrPrompt = currentLine.type === 'blank' || currentLine.type === 'prompt';

    const startTimeout = setTimeout(() => {
      if (isBlankOrPrompt) {
        setRenderedLines(prev => [
          ...prev,
          {
            id: currentLineIndex,
            type: currentLine.type,
            text: currentLine.text,
            fullText: currentLine.text,
            isTyping: false,
            isComplete: true,
            delay,
            speed,
          },
        ]);
        setCurrentLineIndex(prev => prev + 1);
        return;
      }

      const newLine: RenderedLine = {
        id: currentLineIndex,
        type: currentLine.type,
        text: '',
        fullText: currentLine.text,
        isTyping: true,
        isComplete: false,
        delay,
        speed,
      };
      setRenderedLines(prev => [...prev, newLine]);

      let charIndex = 0;
      const fullText = currentLine.text;

      const typeChar = () => {
        if (charIndex >= fullText.length) {
          setRenderedLines(prev =>
            prev.map(l =>
              l.id === currentLineIndex
                ? { ...l, text: fullText, isTyping: false, isComplete: true }
                : l
            )
          );
          setCursorLineIndex(currentLineIndex);
          setCursorCharIndex(fullText.length);
          setCurrentLineIndex(prev => prev + 1);
          return;
        }

        charIndex++;
        const variation = Math.random() * speed * 0.5;
        const actualSpeed = speed + variation;

        setRenderedLines(prev =>
          prev.map(l =>
            l.id === currentLineIndex
              ? { ...l, text: fullText.slice(0, charIndex) }
              : l
          )
        );
        setCursorLineIndex(currentLineIndex);
        setCursorCharIndex(charIndex);

        timeoutRef.current = setTimeout(typeChar, actualSpeed);
      };

      timeoutRef.current = setTimeout(typeChar, 100);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentLineIndex, lines, typingSpeed, lineDelay, autoStart, mode, interactive, onComplete]);

  // ── Blinking cursor ──
  useEffect(() => {
    const interval = setInterval(() => setShowCursor(prev => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  // ── Focus hidden input when terminal body is clicked ──
  const handleTerminalClick = useCallback(() => {
    if (mode === 'interactive' && inputRef.current) {
      inputRef.current.focus();
      isFocusedRef.current = true;
    }
  }, [mode]);

  // ── Keyboard input handling ──
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (mode !== 'interactive') return;
      const val = e.target.value;
      // Only allow printable ASCII + common chars
      if (/^[\x20-\x7E]*$/.test(val)) {
        setInputBuffer(val);
      }
    },
    [mode]
  );

  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (mode !== 'interactive') return;

      if (e.key === 'Enter') {
        e.preventDefault();
        const raw = inputBuffer.trim();
        if (!raw) return;

        // Add the user's command as a rendered line
        const cmdId = nextLineId;
        setNextLineId(prev => prev + 3);

        setRenderedLines(prev => [
          ...prev,
          {
            id: cmdId,
            type: 'command',
            text: raw,
            fullText: raw,
            isTyping: false,
            isComplete: true,
            delay: 0,
            speed: 0,
          },
        ]);

        // Process command
        setMode('executing');
        setInputBuffer('');

        // Simulate brief execution delay
        setTimeout(() => {
          const parts = raw.split(/\s+/);
          const cmd = parts[0]?.toLowerCase() ?? '';
          const args = parts.slice(1);

          const entry = commandMap.current.get(cmd);

          if (cmd === 'clear') {
            setRenderedLines([]);
            setNextLineId(prev => prev + 10);
            setMode('interactive');
            return;
          }

          const responseLines = entry
            ? entry.handler(args)
            : [
                { type: 'error', text: `  Unknown command: "${cmd}"` },
                { type: 'output', text: '  Type "help" to see available commands' },
              ];

          const startId = cmdId + 1;
          const extraLines: RenderedLine[] = responseLines.map((l, i) => ({
            id: startId + i,
            type: l.type as RenderedLine['type'],
            text: l.text,
            fullText: l.text,
            isTyping: false,
            isComplete: true,
            delay: 0,
            speed: 0,
          }));

          setRenderedLines(prev => [...prev, ...extraLines]);
          setNextLineId(prev => Math.max(prev, startId + extraLines.length + 1));
          setMode('interactive');

          // Re-focus input
          requestAnimationFrame(() => {
            inputRef.current?.focus();
          });
        }, 200);
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setInputBuffer('');
        inputRef.current?.blur();
        isFocusedRef.current = false;
      }
    },
    [mode, inputBuffer, nextLineId]
  );

  // ── Show help message when interactive mode starts ──
  useEffect(() => {
    if (mode === 'interactive' && renderedLines.length > 0) {
      const alreadyHasHint = renderedLines.some(
        l => l.text.includes('Type') && l.text.includes('help')
      );
      if (!alreadyHasHint) {
        setRenderedLines(prev => [
          ...prev,
          {
            id: nextLineId,
            type: 'info',
            text: 'Type "help" to see available commands — try typing something!',
            fullText: 'Type "help" to see available commands — try typing something!',
            isTyping: false,
            isComplete: true,
            delay: 0,
            speed: 0,
          },
          {
            id: nextLineId + 1,
            type: 'blank',
            text: '',
            fullText: '',
            isTyping: false,
            isComplete: true,
            delay: 0,
            speed: 0,
          },
        ]);
        setNextLineId(prev => prev + 3);
      }

      // Focus input
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [mode, renderedLines, nextLineId]);

  // ── Render helpers ──
  const effectiveCursorLine = isComplete ? Math.max(0, lines.length - 1) : cursorLineIndex;

  const renderLineContent = (line: RenderedLine, lineIndex: number) => {
    if (line.type === 'blank') return <br />;

    const showCursorOnThisLine = lineIndex === effectiveCursorLine && isComplete && mode === 'typing';
    const isCurrentlyTyping = line.isTyping && lineIndex === currentLineIndex - 1;

    return (
      <>
        <span className="terminal-line-text">
          {line.type === 'command' && <span className="terminal-prompt">{'>'}{' '}</span>}
          {line.type === 'prompt' && <span className="terminal-prompt-sign">$ </span>}
          {highlightSyntax(line.text, line.type)}
        </span>
        {(showCursorOnThisLine || isCurrentlyTyping) && showCursor && (
          <span className="terminal-cursor" />
        )}
      </>
    );
  };

  return (
    <div className={`terminal-wrapper ${className} ${mode === 'interactive' ? 'terminal-interactive' : ''}`}>
      <div className="terminal-window" onClick={handleTerminalClick}>
        {/* Window Header */}
        <div className="terminal-header">
          <div className="terminal-controls">
            <span className="terminal-control terminal-control-close" />
            <span className="terminal-control terminal-control-minimize" />
            <span className="terminal-control terminal-control-maximize" />
          </div>
          <div className="terminal-title">{title}</div>
          <div className="terminal-header-spacer" />
        </div>

        {/* Terminal Body */}
        <div className="terminal-body" ref={containerRef}>
          <div className="terminal-content">
            {renderedLines.map((line, index) => (
              <div
                key={line.id}
                className={`terminal-line terminal-line-${line.type}`}
                style={line.type === 'blank' ? { height: '1.2em' } : undefined}
              >
                {renderLineContent(line, index)}
              </div>
            ))}

            {/* Interactive prompt line */}
            {mode === 'interactive' && (
              <div className="terminal-line terminal-line-interactive-prompt">
                <span className="terminal-prompt-sign">$ </span>
                <span className="terminal-input-display">{inputBuffer}</span>
                {showCursor && <span className="terminal-cursor" />}
              </div>
            )}

            {/* Executing indicator */}
            {mode === 'executing' && (
              <div className="terminal-line terminal-line-interactive-prompt">
                <span className="terminal-prompt-sign">$ </span>
                <span className="terminal-input-display">{inputBuffer}</span>
              </div>
            )}

            {/* Initial cursor when empty */}
            {renderedLines.length === 0 && mode !== 'interactive' && (
              <span className="terminal-cursor" />
            )}
          </div>
        </div>

        {/* Hidden input for capturing keyboard input */}
        <input
          ref={inputRef}
          type="text"
          className="terminal-hidden-input"
          value={inputBuffer}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          onFocus={() => { isFocusedRef.current = true; }}
          onBlur={() => { isFocusedRef.current = false; }}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal command input"
        />
      </div>
    </div>
  );
}

// ─── Syntax Highlighting ────────────────────────────────

function highlightSyntax(text: string, type: TerminalLine['type']): React.ReactNode {
  if (type === 'output') {
    const fileRegex = /(\/[^\s]+|[\w-]+\.\w+)/g;
    const parts = text.split(fileRegex);
    return parts.map((part, i) => {
      if (part.match(fileRegex) && !part.includes(' ')) {
        return <span key={i} className="terminal-filename">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  if (type === 'command') {
    const knownCommands = [
      'npm', 'node', 'git', 'cd', 'ls', 'cat', 'echo', 'curl', 'python',
      'npx', 'yarn', 'pnpm', 'docker', 'kubectl', 'aws', 'gcloud',
      'pip', 'make', 'sudo', 'ssh', 'scp', 'grep', 'find', 'chmod',
      'help', 'about', 'stats', 'students', 'courses', 'attendance',
      'analytics', 'ai-tools', 'version', 'clear',
    ];

    const firstSpace = text.indexOf(' ');
    const commandName = firstSpace > 0 ? text.slice(0, firstSpace) : text;

    if (knownCommands.includes(commandName)) {
      return (
        <>
          <span className="terminal-command-name">{commandName}</span>
          {firstSpace > 0 && (
            <span className="terminal-command-args">{text.slice(firstSpace)}</span>
          )}
        </>
      );
    }

    if (text.startsWith('$ ')) {
      const rest = text.slice(2);
      const restSpace = rest.indexOf(' ');
      const cmd = restSpace > 0 ? rest.slice(0, restSpace) : rest;
      if (knownCommands.includes(cmd)) {
        return (
          <>
            <span className="terminal-prompt-sign">$ </span>
            <span className="terminal-command-name">{cmd}</span>
            {restSpace > 0 && <span className="terminal-command-args">{rest.slice(restSpace)}</span>}
          </>
        );
      }
    }

    return <span>{text}</span>;
  }

  if (type === 'success') {
    const textParts = text.split(/(✓|✔|✅|success|completed|done)/gi);
    return textParts.map((part, i) => {
      if (part.match(/^(✓|✔|✅)$/) || ['success', 'completed', 'done'].includes(part.toLowerCase())) {
        return <span key={i} className="terminal-success-highlight">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  if (type === 'warning') {
    const textParts = text.split(/(⚠|warning|caution|注意)/gi);
    return textParts.map((part, i) => {
      if (part.match(/^(⚠|⚠️)$/) || ['warning', 'caution', '注意'].includes(part.toLowerCase())) {
        return <span key={i} className="terminal-warning-highlight">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  if (type === 'error') {
    const textParts = text.split(/(✗|✘|❌|error|failed|fatal)/gi);
    return textParts.map((part, i) => {
      if (part.match(/^(✗|✘|❌)$/) || ['error', 'failed', 'fatal'].includes(part.toLowerCase())) {
        return <span key={i} className="terminal-error-highlight">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  if (type === 'info') {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return <span key={i} className="terminal-url">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  if (type === 'filename') {
    return <span className="terminal-filename">{text}</span>;
  }

  return <span>{text}</span>;
}
