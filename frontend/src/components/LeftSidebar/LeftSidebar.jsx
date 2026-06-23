import React from 'react';
import FileUpload from './FileUpload';
import ResearchesSection from './ResearchesSection';
import AllFilesSection from './AllFilesSection';
import './LeftSidebar.css';

function LeftSidebar({
    papers,
    researches,
    activeResearch,
    chatMode,
    onFileUpload,
    onDeletePaper,
    onResearchesChange,
    onActiveResearchChange,
    onChatModeChange,
    onMessagesReset,
    onHomeClick
}) {
    const handleHomeClick = () => {
        onChatModeChange('home');
        onActiveResearchChange(null);
        onMessagesReset();
        if (onHomeClick) onHomeClick();
    };

    return (
        <div className="left-sidebar">
            <div className="sidebar-header" onClick={handleHomeClick} style={{ cursor: 'pointer' }}>
                <div className="header-content">
                    <div className="logo">
                        <div className="logo-icon">📚</div>
                        <div className="logo-text">
                            <h1>Research Hub</h1>
                            <p>AI-Powered Analysis</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="sidebar-content">
                <FileUpload onFileUpload={onFileUpload} />
                
                <ResearchesSection
                    papers={papers}
                    researches={researches}
                    activeResearch={activeResearch}
                    onResearchesChange={onResearchesChange}
                    onActiveResearchChange={(research) => {
                        onActiveResearchChange(research);
                        onChatModeChange('research');
                        onMessagesReset();
                    }}
                />
            </div>

            <AllFilesSection
                papers={papers}
                onDeletePaper={onDeletePaper}
            />
        </div>
    );
}

export default LeftSidebar;