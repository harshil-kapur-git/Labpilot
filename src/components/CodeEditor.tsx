import React from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../context/ThemeContext';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
  readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  height = '360px',
  readOnly = false,
}) => {
  const { theme } = useTheme();

  return (
    <div className="border border-[var(--border-subtle)] rounded-md overflow-hidden bg-[var(--bg-secondary)]">
      <Editor
        height={height}
        defaultLanguage="python"
        value={value}
        onChange={(val) => onChange(val ?? '')}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        options={{
          minimap: { enabled: false },
          fontSize: 13.5,
          fontFamily: "'JetBrains Mono', monospace",
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          insertSpaces: true,
          readOnly,
          padding: { top: 12, bottom: 12 },
          renderLineHighlight: 'line',
        }}
        loading={
          <div className="flex items-center justify-center h-full text-xs text-[var(--text-muted)] font-mono">
            Loading Python editor...
          </div>
        }
      />
    </div>
  );
};
