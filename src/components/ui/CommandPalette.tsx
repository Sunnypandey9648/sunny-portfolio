import { useState, useEffect, useRef, type FC } from 'react';
import { scrollToSection } from '@/utils/helpers';
import './CommandPalette.css';

interface Command {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  category: string;
}

const CommandPalette: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = [
    { id: 'home', label: 'Go to Home', icon: '🏠', action: () => scrollToSection('hero'), category: 'Navigation' },
    { id: 'about', label: 'Go to About', icon: '👤', action: () => scrollToSection('about'), category: 'Navigation' },
    { id: 'skills', label: 'Go to Skills', icon: '⚡', action: () => scrollToSection('skills'), category: 'Navigation' },
    { id: 'experience', label: 'Go to Experience', icon: '💼', action: () => scrollToSection('experience'), category: 'Navigation' },
    { id: 'projects', label: 'Go to Projects', icon: '🚀', action: () => scrollToSection('projects'), category: 'Navigation' },
    { id: 'services', label: 'Go to Services', icon: '🔧', action: () => scrollToSection('services'), category: 'Navigation' },
    { id: 'education', label: 'Go to Education', icon: '🎓', action: () => scrollToSection('education'), category: 'Navigation' },
    { id: 'contact', label: 'Go to Contact', icon: '✉️', action: () => scrollToSection('contact'), category: 'Navigation' },
    { id: 'resume', label: 'Download Resume', icon: '📄', action: () => window.open('/Sunny_Pandey_Resume_2026.pdf', '_blank'), category: 'Actions' },
    { id: 'linkedin', label: 'Open LinkedIn', icon: '🔗', action: () => window.open('https://linkedin.com/in/sunny-pandey-36b632148', '_blank'), category: 'Actions' },
    { id: 'github', label: 'Open GitHub', icon: '💻', action: () => window.open('https://github.com/sunnypandey', '_blank'), category: 'Actions' },
    { id: 'email', label: 'Send Email', icon: '📧', action: () => window.open('mailto:sunnypandey2017@gmail.com'), category: 'Actions' },
    { id: 'theme', label: 'Toggle Theme', icon: '🌓', action: () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    }, category: 'Actions' },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setQuery('');
      setSelectedIdx(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      filtered[selectedIdx].action();
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cmd-palette-overlay" onClick={() => setIsOpen(false)}>
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-palette__search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyNav}
          />
          <kbd className="cmd-palette__kbd">ESC</kbd>
        </div>
        <div className="cmd-palette__list">
          {filtered.length === 0 && (
            <div className="cmd-palette__empty">No results found</div>
          )}
          {filtered.map((cmd, i) => (
            <button
              key={cmd.id}
              className={`cmd-palette__item ${i === selectedIdx ? 'active' : ''}`}
              onClick={() => { cmd.action(); setIsOpen(false); }}
              onMouseEnter={() => setSelectedIdx(i)}
            >
              <span className="cmd-palette__item-icon">{cmd.icon}</span>
              <span className="cmd-palette__item-label">{cmd.label}</span>
              <span className="cmd-palette__item-cat">{cmd.category}</span>
            </button>
          ))}
        </div>
        <div className="cmd-palette__footer">
          <span><kbd>↑↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Select</span>
          <span><kbd>Esc</kbd> Close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
