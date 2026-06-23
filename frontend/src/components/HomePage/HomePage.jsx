import React, { useRef } from 'react';
import { Upload, Plus } from 'lucide-react';
import './HomePage.css';

function HomePage({ onUploadClick, onAddResearchClick, papers, researches }) {
    return (
        <div className="home-page">
            <div className="home-container">
                <div className="home-header">
                    <div className="home-logo">📚</div>
                    <h1>Welcome to Research Hub</h1>
                    <p>Intelligent Research Paper Analysis</p>
                </div>

                <div className="home-options">
                    <div className="option-card upload-card" onClick={onUploadClick}>
                        <div className="option-icon">
                            <Upload size={48} />
                        </div>
                        <h3>Upload File</h3>
                        <p>Upload research papers (PDF format) to analyze and ask questions</p>
                        <div className="papers-count">
                            {papers.length} paper{papers.length !== 1 ? 's' : ''} uploaded
                        </div>
                    </div>

                    <div className="option-card research-card" onClick={onAddResearchClick}>
                        <div className="option-icon">
                            <Plus size={48} />
                        </div>
                        <h3>Add Research Topic</h3>
                        <p>Create and organize research projects to track papers and queries</p>
                        <div className="research-count">
                            {researches.length} research topic{researches.length !== 1 ? 's' : ''}
                        </div>
                    </div>
                </div>

                <div className="home-info">
                    <h3>How it works</h3>
                    <ol>
                        <li><strong>Upload papers:</strong> Add PDF files to the system</li>
                        <li><strong>Create research topics:</strong> Organize papers into research projects</li>
                        <li><strong>Ask questions:</strong> Query papers with natural language</li>
                        <li><strong>Get answers:</strong> AI generates cited responses with page references</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
