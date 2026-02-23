import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserById } from '../services/userService';

const IssueCard = ({ issue }) => {

  const navigate = useNavigate();
  
  const [assigneeData, setAssigneeData] = useState(null);

  useEffect(() => {
    const fetchAssigneeData = async () => {
      if (issue.assignee) {
        const data = await getUserById(issue.assignee);
        setAssigneeData(data);
      }
    };

    fetchAssigneeData();
  }, [issue.assignee]);

  const handleCardClick = () => {
    navigate(`/view-issue/${issue.id}`);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'CRITICAL':
        return { bg: '#fee', color: '#c00', label: 'Critical' };
      case 'HIGH':
        return { bg: '#ffe5e5', color: '#d63031', label: 'High' };
      case 'MEDIUM':
        return { bg: '#fff3cd', color: '#856404', label: 'Medium' };
      case 'LOW':
        return { bg: '#d4edda', color: '#155724', label: 'Low' };
      default:
        return { bg: '#e9ecef', color: '#495057', label: priority };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const priorityStyle = getPriorityColor(issue.priority);

  return (
    <div 
      onClick={handleCardClick}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: '1px solid #e9ecef'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Header: ID and Date */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <span style={{ 
          fontSize: '14px', 
          fontWeight: '600', 
          color: '#2c3e50'
        }}>
          #{issue.id}
        </span>
        <span style={{ 
          fontSize: '12px', 
          color: '#7f8c8d'
        }}>
          {formatDate(issue.createdOn)}
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '15px',
        fontWeight: '600',
        color: '#2c3e50',
        margin: '0 0 8px 0',
        lineHeight: '1.4'
      }}>
        {issue.summary || 'Untitled Issue'}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '13px',
        color: '#7f8c8d',
        margin: '0 0 16px 0',
        lineHeight: '1.5',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
        {issue.description || 'No description provided'}
      </p>

      {/* Footer: Assignee and Priority */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginTop: '12px'
      }}>
        {/* Assignee */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px'
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: '#e9ecef',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '600',
            color: '#495057',
            overflow: 'hidden'
          }}>
            {assigneeData?.profile ? (
              <img 
                src={assigneeData.profile} 
                alt={assigneeData.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              assigneeData?.name?.charAt(0).toUpperCase() || '?'
            )}
          </div>
          <span style={{ 
            fontSize: '13px', 
            color: '#495057',
            fontWeight: '500'
          }}>
            {assigneeData?.name || 'Unassigned'}
          </span>
        </div>

        {/* Priority Badge */}
        <span style={{
          padding: '4px 10px',
          borderRadius: '12px',
          fontSize: '11px',
          fontWeight: '600',
          backgroundColor: priorityStyle.bg,
          color: priorityStyle.color
        }}>
          {priorityStyle.label}
        </span>
      </div>
    </div>
  );
};

export default IssueCard;