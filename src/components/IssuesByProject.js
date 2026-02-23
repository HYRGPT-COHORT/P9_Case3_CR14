import React, { useEffect, useState } from 'react'
import { getIssuesByProjectId } from '../services/IssueService';
import IssueCard from './IssueCard';
import Search from './Search';

const IssuesByProject = ({ projectId, projectName }) => {

    const [issues, setIssues] = useState([]);

    const [error, setError] = useState(null);

    const [loading, setLoading] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getIssuesByProjectId(projectId);
                setIssues(Array.isArray(response) ? response : [response]);
            } catch (error) {
                setError('Failed to fetch issues. Please try again later.');
                setIssues([]);     
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, [projectId]);

    // Filter issues by search term
    const filteredIssues = issues.filter(issue => 
        issue.summary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        issue.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Categorize issues by status
    const groupedIssues = {
        TO_DO: filteredIssues.filter(issue => issue.status === 'TO_DO'),
        DEVELOPMENT: filteredIssues.filter(issue => issue.status === 'DEVELOPMENT'),
        TESTING: filteredIssues.filter(issue => issue.status === 'TESTING'),
        COMPLETED: filteredIssues.filter(issue => issue.status === 'COMPLETED')
    };

    const statusConfig = {
        TO_DO: { 
            label: 'TO DO', 
            color: '#dc3545',
            icon: '≡'
        },
        DEVELOPMENT: { 
            label: 'DEVELOPMENT', 
            color: '#ffc107',
            icon: '</>'
        },
        TESTING: { 
            label: 'TESTING', 
            color: '#17a2b8',
            icon: '⚡'
        },
        COMPLETED: { 
            label: 'COMPLETED', 
            color: '#28a745',
            icon: '✓'
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <h2 style={{ color: '#2c3e50', marginBottom: '8px' }}>Issues for Project: <i>{projectName}</i></h2>
                <p style={{ color: '#7f8c8d', fontSize: '14px' }}>Total Issues: {issues.length}</p>
            </div>

            <Search 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                placeholder="Search issues by summary or description..."
            />

            {loading && <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '40px' }}>Loading issues...</p>}
            {error && <p style={{ textAlign: 'center', color: '#e74c3c', padding: '40px' }}>{error}</p>}

            {!loading && !error && issues.length === 0 && (
                <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '40px' }}>No issues found for this project</p>
            )}

            {!loading && !error && issues.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '20px',
                    alignItems: 'start'
                }}>
                    {Object.entries(statusConfig).map(([statusKey, config]) => (
                        <div key={statusKey}>
                            {/* Column Header */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginBottom: '16px',
                                paddingBottom: '12px',
                                borderBottom: `3px solid ${config.color}`
                            }}>
                                <span style={{ fontSize: '16px' }}>{config.icon}</span>
                                <span style={{
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    color: '#495057',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}>
                                    {config.label}
                                </span>
                                <span style={{
                                    backgroundColor: config.color,
                                    color: 'white',
                                    borderRadius: '12px',
                                    padding: '2px 8px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    minWidth: '24px',
                                    textAlign: 'center'
                                }}>
                                    {groupedIssues[statusKey].length}
                                </span>
                            </div>

                            {/* Issues in this column */}
                            <div>
                                {groupedIssues[statusKey].map((issue) => (
                                    <IssueCard key={issue.id} issue={issue} />
                                ))}
                                {groupedIssues[statusKey].length === 0 && (
                                    <div style={{
                                        padding: '20px',
                                        textAlign: 'center',
                                        color: '#adb5bd',
                                        fontSize: '13px',
                                        fontStyle: 'italic'
                                    }}>
                                        No issues
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default IssuesByProject