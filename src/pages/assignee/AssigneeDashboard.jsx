import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { getIssuesByAssignee, updateIssue } from '../../api/issueApi';
import AssigneeSidebar from './AssigneeSidebar';
import AssigneeHeader from './AssigneeHeader';
import IssueColumn from './IssueColumn';
import IssueDetailModal from './IssueDetailModal';
import '../../styles/assigneeDashboard.css';

const STATUS_COLUMNS = ['ToDo', 'Development', 'Testing', 'Completed'];

const AssigneeDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch issues assigned to this user 
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        setLoading(true);
        setError(null);
        const assigneeId = user?.userId;

        if (!assigneeId) {
          setError('User ID not found');
          setLoading(false);
          return;
        }
        console.log('Fetching issues for assignee:', assigneeId);
        const response = await getIssuesByAssignee(assigneeId);
        console.log('Fetched issues:', response.data);
        setIssues(response.data);
      } catch (err) {
        console.error('Error fetching assignee issues:', err);
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchIssues();
    }
  }, [user]);

  // Logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Search filter
  const lower = searchText.toLowerCase();
  const filtered = searchText.trim() 
   ? issues.filter((issue) =>
          (issue.summary || '').toLowerCase().includes(lower) ||
          (issue.description || '').toLowerCase().includes(lower)
      )
    : issues;

  // Group by status
  const grouped = {};
  //Create empty arrays for all statuses to ensure columns show even if no issues
  STATUS_COLUMNS.forEach((col) => (grouped[col] = []));
// Then fill the arrays with issues based on their status (default to 'ToDo' if missing)
  filtered.forEach((issue) => {
    const status = issue.status || 'ToDo';
    if (grouped[status]) {
//if the issue has a status that matches one of our columns, add it to that column's array
      grouped[status].push(issue);
    } else {
      grouped['ToDo'].push(issue);
    }
  });

  // Handle status update
  const handleSaveStatus = async (issueId, newStatus) => {
    if (isUpdating) return; // Prevent double-clicks
    try {
      setIsUpdating(true);
      console.log('UPDATE PROCESS STARTED');
      console.log('Issue ID:', issueId);
      console.log('New Status:', newStatus);
      console.log('All Issues:', issues);

      // 1. Find the full issue object from local state
      const issueToUpdate = issues.find((i) => i.issueId === issueId);

      if (!issueToUpdate) {
        console.error(' Issue not found in local state');
        console.error('Looking for issueId:', issueId);
        console.error('Available issueIds:', issues.map(i => i.issueId));
        alert('Issue not found in local state. Please refresh the page.');
        return;
      }

      console.log('Found issue to update:', issueToUpdate);

      // 2. Build the updated issue payload with ALL required fields
      const today = new Date().toISOString().split('T')[0];
      

   // included all fields in the payload, not just the ones that changed, 
   // because the API expects a full issue object for updates. 
      const payload = {
        summary: issueToUpdate.summary,
        description: issueToUpdate.description || '',
        type: issueToUpdate.type,
        priority: issueToUpdate.priority,
        status: newStatus, // New status
        assigneeId: issueToUpdate.assigneeId,
        projectId: issueToUpdate.projectId,
        createdBy: issueToUpdate.createdBy,
        createdOn: issueToUpdate.createdOn,
        lastUpdatedOn: today, //Update timestamp
        storyPoints: issueToUpdate.storyPoints || null,
        sprint: issueToUpdate.sprint || null,
        tags: issueToUpdate.tags || null,
      };

      console.log(' Sending payload to API:', payload);

      // 3. Call the API — PUT /api/issues/{issueId}
      const response = await updateIssue(issueId, payload);
      console.log(' API Response:', response.data);

      // 4. Update local state so the card moves immediately
      setIssues((prev) =>
        prev.map((i) =>
          i.issueId === issueId 
            ? { ...i, status: newStatus, lastUpdatedOn: today } 
            : i
        )
      );

      console.log('Local state updated');

      // 5. Close the modal
      setSelectedIssue(null);
      
      console.log('UPDATE PROCESS COMPLETED');
    } catch (err) {
      console.error('Error updating issue status:', err);
      console.error('Error response:', err.response);
      console.error('Error data:', err.response?.data);
      
      const errorMessage = 
        err.response?.data?.message || 
        err.response?.data || 
        err.message || 
        'Unknown error occurred';
      
      alert(`Failed to update status:\n${errorMessage}`);
    } finally {
      setIsUpdating(false);
    }
  };

  // ---- Handle card click ----
  const handleCardClick = (issue) => {
    console.log('Card clicked:', issue);
    setSelectedIssue(issue);
  };

  return (
    <div className="assignee-dashboard">
      <AssigneeSidebar
        user={user}
        issueCount={issues.length}
        onLogout={handleLogout}
      />

      <div className="assignee-main">
        <AssigneeHeader
          searchText={searchText}
          onSearchChange={setSearchText}
        />

        {/* Loading State */}
        {loading && (
          <div className="kanban-loading">
            <div className="spinner"></div>
            <p>Loading your issues...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="kanban-error">
            <p>⚠️ {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}

        {/* Search Results Indicator */}
        {!loading && !error && searchText.trim() && (
          <div className="search-results-indicator">
            Showing <strong>{filtered.length}</strong> of{' '}
            <strong>{issues.length}</strong> issues matching "
            <em>{searchText}</em>"
          </div>
        )}

        {/* Empty State - No Issues */}
        {!loading && !error && issues.length === 0 && (
          <div className="kanban-empty-state">
            <div className="empty-icon">📋</div>
            <h3>No issues assigned yet</h3>
            <p>You don't have any issues assigned to you at the moment.</p>
          </div>
        )}

        {/* Kanban Board */}
        {!loading && !error && issues.length > 0 && (
          <div className="kanban-board">
            {STATUS_COLUMNS.map((status) => (
              <IssueColumn
                key={status}
                title={status}
                issues={grouped[status]}
                onCardClick={handleCardClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Issue Detail Modal */}
      {selectedIssue && (
        <IssueDetailModal
          issue={selectedIssue}
          statusOptions={STATUS_COLUMNS}
          onSave={handleSaveStatus}
          onClose={() => setSelectedIssue(null)}
          isUpdating={isUpdating}
          currentUser={user}
        />
      )}
    </div>
  );
};

export default AssigneeDashboard;



