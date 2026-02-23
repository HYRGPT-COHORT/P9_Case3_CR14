// import React from 'react'
// import { useParams } from 'react-router-dom';

// const ViewIssue = () => {

//   const { id } = useParams();

//   const [issue, setIssue] = React.useState(null);

//   return (
//     <div>
//       <h2>Issue</h2>
//       <p>Issue ID: {id}</p>
//       {/* Display issue details here */}
      
//     </div>
//   )
// }

// export default ViewIssue

import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { getIssueById } from '../services/IssueService';
import { getUserById } from '../services/userService';
import NavBar from './NavBar';
import SideNavBar from './SideNavBar';

const ViewIssue = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);
  const [assigneeData, setAssigneeData] = useState(null);
  const [creatorData, setCreatorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIssueDetails = async () => {
      try {
        setLoading(true);
        
        // Fetch issue details
        const issueData = await getIssueById(id);
        setIssue(issueData);

        // Fetch assignee details if exists
        if (issueData.assignee) {
          const assignee = await getUserById(issueData.assignee);
          setAssigneeData(assignee);
        }

        // Fetch creator details if exists
        if (issueData.createdBy) {
          console.log('Fetching creator with ID:', issueData.createdBy);
          const creator = await getUserById(issueData.createdBy);
          console.log('Creator data received:', creator);
          setCreatorData(creator);
        } else {
          console.log('No createdBy field in issue data');
        }

      } catch (err) {
        console.error('Error fetching issue details:', err);
        setError('Failed to load issue details');
      } finally {
        setLoading(false);
      }
    };

    fetchIssueDetails();
  }, [id]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'CRITICAL':
        return { bg: '#fee', color: '#c00' };
      case 'HIGH':
        return { bg: '#ffe5e5', color: '#d63031' };
      case 'MEDIUM':
        return { bg: '#fff3cd', color: '#856404' };
      case 'LOW':
        return { bg: '#d4edda', color: '#155724' };
      default:
        return { bg: '#e9ecef', color: '#495057' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'TO_DO':
        return { bg: '#fee', color: '#dc3545' };
      case 'DEVELOPMENT':
        return { bg: '#fff3cd', color: '#ffc107' };
      case 'TESTING':
        return { bg: '#d1ecf1', color: '#17a2b8' };
      case 'COMPLETED':
        return { bg: '#d4edda', color: '#28a745' };
      default:
        return { bg: '#e9ecef', color: '#495057' };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
        <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
          <SideNavBar />
        </aside>
        <div style={{ flex: 1 }}>
          <NavBar />
          <main style={{ padding: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              background: '#ffffff',
              padding: '35px',
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              textAlign: 'center',
              color: '#2c3e50'
            }}>
              <p>Loading issue details...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
        <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
          <SideNavBar />
        </aside>
        <div style={{ flex: 1 }}>
          <NavBar />
          <main style={{ padding: '30px' }}>
            <div style={{
              maxWidth: '600px',
              margin: '0 auto',
              background: '#ffffff',
              padding: '35px',
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <p style={{ color: '#e74c3c', marginBottom: '20px' }}>{error || 'Issue not found'}</p>
              <button 
                onClick={() => navigate(-1)}
                style={{
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)'
                }}
              >
                ← Go Back
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const priorityStyle = getPriorityColor(issue.priority);
  const statusStyle = getStatusColor(issue.status);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <aside style={{ width: '200px', minHeight: '100vh', background: '#ffffff', boxShadow: '2px 0 8px rgba(0,0,0,0.05)' }}>
        <SideNavBar />
      </aside>
      
      <div style={{ flex: 1 }}>
        <NavBar />
        
        <main style={{ padding: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <button 
              onClick={() => navigate(-1)}
              style={{
                padding: '8px 16px',
                background: '#ffffff',
                color: '#2c3e50',
                border: '1.5px solid #dfe4ea',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = '#2c3e50';
                e.target.style.backgroundColor = '#f8f9fa';
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = '#dfe4ea';
                e.target.style.backgroundColor = '#ffffff';
              }}
            >
              ← Back
            </button>
          </div>

          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            background: '#ffffff',
            padding: '35px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            border: 'none'
          }}>
            {/* Header with Issue ID */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px',
              paddingBottom: '20px',
              borderBottom: '2px solid #e9ecef'
            }}>
              <div>
                <div style={{ 
                  fontSize: '14px', 
                  color: '#7f8c8d', 
                  marginBottom: '8px',
                  fontWeight: '500'
                }}>
                  Issue ID
                </div>
                <h1 style={{ 
                  fontSize: '28px', 
                  fontWeight: 'bold', 
                  color: '#2c3e50',
                  margin: 0
                }}>
                  #{issue.id}
                </h1>
              </div>
              <button 
                onClick={() => navigate(`/edit-issue/${issue.id}`)}
                style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(44, 62, 80, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(44, 62, 80, 0.3)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.2)';
                }}
              >
                <span>✏️</span> Edit Issue
              </button>
            </div>

            {/* Summary */}
            <h2 style={{
              fontSize: '22px',
              fontWeight: '600',
              color: '#2c3e50',
              marginBottom: '24px',
              lineHeight: '1.4'
            }}>
              {issue.summary}
            </h2>

            {/* Status, Priority, Type Badges */}
            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              marginBottom: '30px',
              flexWrap: 'wrap'
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <span style={{ fontSize: '12px', color: '#7f8c8d', fontWeight: '500' }}>Status</span>
                <span style={{
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: '600',
                  backgroundColor: statusStyle.bg,
                  color: statusStyle.color,
                  display: 'inline-block'
                }}>
                  {issue.status.replace('_', ' ')}
                </span>
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <span style={{ fontSize: '12px', color: '#7f8c8d', fontWeight: '500' }}>Priority</span>
                <span style={{
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: '600',
                  backgroundColor: priorityStyle.bg,
                  color: priorityStyle.color,
                  display: 'inline-block'
                }}>
                  {issue.priority}
                </span>
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <span style={{ fontSize: '12px', color: '#7f8c8d', fontWeight: '500' }}>Type</span>
                <span style={{
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: '600',
                  backgroundColor: '#e9ecef',
                  color: '#495057',
                  display: 'inline-block'
                }}>
                  {issue.type}
                </span>
              </div>
            </div>

            {/* Description Section */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2c3e50',
                marginBottom: '12px'
              }}>
                Description
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#495057',
                lineHeight: '1.7',
                backgroundColor: '#f8f9fa',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #e9ecef'
              }}>
                {issue.description}
              </p>
            </div>

            {/* Project Details Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '20px',
              marginBottom: '30px',
              padding: '20px',
              backgroundColor: '#f8f9fa',
              borderRadius: '12px',
              border: '1px solid #e9ecef'
            }}>
              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '6px', fontWeight: '500' }}>
                  Project ID
                </div>
                <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                  {issue.project}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '6px', fontWeight: '500' }}>
                  Sprint
                </div>
                <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                  {issue.sprint || 'N/A'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '6px', fontWeight: '500' }}>
                  Story Points
                </div>
                <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                  {issue.storyPoint || 'N/A'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '6px', fontWeight: '500' }}>
                  Tags
                </div>
                <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                  {issue.tags || 'N/A'}
                </div>
              </div>
            </div>

            {/* People Section */}
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2c3e50',
                marginBottom: '16px'
              }}>
                People
              </h3>

              {/* Assignee */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                marginBottom: '12px',
                border: '1px solid #e9ecef'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#e9ecef',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#495057',
                  overflow: 'hidden',
                  flexShrink: 0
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
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '4px' }}>
                    Assigned to
                  </div>
                  <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                    {assigneeData?.name || 'Unassigned'}
                  </div>
                  {assigneeData?.email && (
                    <div style={{ fontSize: '13px', color: '#7f8c8d' }}>
                      {assigneeData.email}
                    </div>
                  )}
                </div>
              </div>

              {/* Creator */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                border: '1px solid #e9ecef'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#e9ecef',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#495057',
                  flexShrink: 0
                }}>
                  {creatorData?.profile ? (
                    <img 
                      src={creatorData.profile} 
                      alt={creatorData.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    creatorData?.name?.charAt(0).toUpperCase() || '?'
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '4px' }}>
                    Created by
                  </div>
                  <div style={{ fontSize: '15px', color: '#2c3e50', fontWeight: '600' }}>
                    {creatorData?.name || 'Unknown'}
                  </div>
                  {creatorData?.email && (
                    <div style={{ fontSize: '13px', color: '#7f8c8d' }}>
                      {creatorData.email}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '16px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px',
              border: '1px solid #e9ecef'
            }}>
              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '4px' }}>
                  Created on
                </div>
                <div style={{ fontSize: '14px', color: '#2c3e50', fontWeight: '600' }}>
                  {formatDate(issue.createdOn)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#7f8c8d', marginBottom: '4px' }}>
                  Last updated
                </div>
                <div style={{ fontSize: '14px', color: '#2c3e50', fontWeight: '600' }}>
                  {formatDate(issue.lastUpdated)}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default ViewIssue