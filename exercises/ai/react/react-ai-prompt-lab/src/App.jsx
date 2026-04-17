import { useState } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(
    "• Use specific examples in your prompt\n• Specify the desired length or tone\n• Role-play: 'Act as a professional copywriter...'"
  );

  const promptExamples = [
    "Write a short welcome message for a website.",
    "Summarize a paragraph in simple language.",
    "Create three blog title ideas about coding."
  ];

  const tips = [
    "Be clear about what you want.",
    "Include useful context.",
    "Ask for the format you need.",
    "Revise weak prompts and test again."
  ];

  return (
    <div className="app">
      <header>
        <h1>AI Prompt Lab</h1>
        <p className="subtitle">Practice writing better prompts • Learn • Improve</p>
      </header>

      <main className="container">
        {/* Prompt Examples Section */}
        <section className="section">
          <h2>Prompt Examples</h2>
          <ul className="examples-list">
            {promptExamples.map((example, index) => (
              <li key={index}>• {example}</li>
            ))}
          </ul>
        </section>

        {/* Prompt Writing Tips */}
        <section className="section">
          <h2>Prompt Writing Tips</h2>
          <ul className="tips-list">
            {tips.map((tip, index) => (
              <li key={index}>• {tip}</li>
            ))}
          </ul>
        </section>

        {/* Lab Notes - Editable Section */}
        <section className="section lab-notes">
          <h2>Lab Notes</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your own prompt-writing ideas here..."
            rows={6}
          />
          <p className="note-hint">✏️ Edit this section with your own ideas!</p>
        </section>

        {/* Interactive Prompt Tester (Bonus Feature) */}
        <section className="section tester">
          <h2>Try It Yourself</h2>
          <p>Write a prompt and see how it looks:</p>
          <textarea
            className="prompt-input"
            placeholder="Type your prompt here..."
            rows={4}
          />
          <button className="test-btn">Test This Prompt</button>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>AI Prompt Lab • Built by Billie • Web Development Bootcamp • Spring 2026</p>
      </footer>
    </div>
  );
}

export default App;