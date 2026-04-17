import { useState } from 'react';
import './App.css';

function App() {
  const [projectsAnalyzed, setProjectsAnalyzed] = useState(12);
  const [promptsTested, setPromptsTested] = useState(34);
  const [timeSaved, setTimeSaved] = useState(8);

  // Simple interactive example: Increment stats
  const incrementStats = () => {
    setProjectsAnalyzed(prev => prev + 1);
    setPromptsTested(prev => prev + 3);
    setTimeSaved(prev => prev + 1);
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header>
        <h1>AI Dashboard</h1>
        <p className="subtitle">Welcome to PromptForge — Your Personal AI Productivity Hub</p>
      </header>

      {/* AI Tools Section */}
      <section className="tools-section">
        <h2>AI Tools</h2>
        <div className="tools-grid">
          <div className="tool-card">
            <h3>📝 Content Generator</h3>
            <p>Quickly create blog posts, social media captions, emails, and marketing copy with just a few clicks. Perfect for writers and marketers.</p>
          </div>

          <div className="tool-card">
            <h3>🧠 Idea Brainstormer</h3>
            <p>Generate creative ideas, solve problems, and overcome writer's block. Great for students, entrepreneurs, and product teams.</p>
          </div>

          <div className="tool-card">
            <h3>📊 Data Summarizer</h3>
            <p>Upload reports, articles, or meeting notes and get clear, concise summaries with key insights highlighted automatically.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Stats */}
      <section className="stats">
        <h2>Dashboard Stats</h2>
        <div className="stats-list">
          <div className="stat-item">
            <div className="stat-number">{projectsAnalyzed}</div>
            <p>Projects Analyzed</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">{promptsTested}</div>
            <p>Prompts Tested</p>
          </div>
          <div className="stat-item">
            <div className="stat-number">{timeSaved} hrs</div>
            <p>Time Saved</p>
          </div>
        </div>
        <button onClick={incrementStats} className="demo-btn">
          Simulate New Activity
        </button>
      </section>

      {/* Footer */}
      <footer>
        <p>AI Dashboard • PromptForge • Built for Web Development Class • Spring 2026</p>
      </footer>
    </div>
  );
}

export default App;