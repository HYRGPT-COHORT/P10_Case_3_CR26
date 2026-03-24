import { useState, useEffect,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Sidebar from '../../components/layout/Sidebar';
import Header from '../../components/layout/Header';
import KanbanBoard from '../../components/issues/KanbanBoard';
import CreateProjectModal from '../../components/projects/CreateProjectModal';
import CreateIssueModal from '../../components/issues/CreateIssueModal';
import EditIssueModal from '../../components/issues/EditIssueModal';
import {getProjectsByOwner} from '../../api/projectApi';
import { getIssuesByProject } from '../../api/issueApi';
import '../../styles/dashboard.css';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

// State variables
  const [currentView, setCurrentView] = useState('dashboard');
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [issuesLoading, setIssuesLoading] = useState(false);
  const [error, setError] = useState('');
  const [showEditIssueModal, setShowEditIssueModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  
  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateIssueModal, setShowCreateIssueModal] = useState(false);

  //Execute on component mount
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchProjects();
  }, []);

// Fetch issues whenever selected project changes, and reset filters
  useEffect(() => {
    if (selectedProjectId) {
      fetchIssues(selectedProjectId);
      setSearchQuery('');

      setFilterAssignee('');   // reset filters on project switch
      setFilterPriority('');
    } else {
      setIssues([]);
    }
  }, [selectedProjectId]);


  // API Calls
  // Fetch projects owned by the user
  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getProjectsByOwner(user.userId);
      const data = response.data;
      setProjects(data);
      if (data.length > 0 && !selectedProjectId) {
        setSelectedProjectId(data[0].id);
      }
    } catch (err) {
      const msg = err.message?.toLowerCase() || '';
      if (msg.includes('no projects found') || msg.includes('not found')) {
        setProjects([]);
      } else {
        setError('Failed to load projects. Please try again.');
        console.error('Error fetching projects:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch issues for a specific project
  const fetchIssues = async (projectId) => {
    setIssuesLoading(true);
    try {
      const response = await getIssuesByProject(projectId);
      setIssues(response.data);
    } catch (err) {
      const msg = err.message?.toLowerCase() || '';
      if (msg.includes('no issues') || msg.includes('not found')) {
        setIssues([]);
      } else {
        console.error('Error fetching issues:', err);
        setIssues([]);
      }
    } finally {
      setIssuesLoading(false);
    }
  };


//Handler functions
// Called after creating a new issue to refresh the list
  const handleIssueCreated = () => {
    if (selectedProjectId) {
      fetchIssues(selectedProjectId);
    }
  };

  const handleEditIssue = (issue) => {
    setSelectedIssue(issue);
    setShowEditIssueModal(true);
  };

  const handleIssueUpdated = async () => {
    if (selectedProjectId) {
      try {
        const res = await getIssuesByProject(selectedProjectId);
        setIssues(res.data);
      } catch (err) {
        console.error('Failed to refresh issues after edit:', err);
      }
    }
  };

// Handle navigation from sidebar
  const handleNavigate = (view) => {
  if (view === 'create-project') {
    setShowCreateModal(true);
  } else if (view === 'create-issue') {
    setShowCreateIssueModal(true);
  }
}

  const handleProjectChange = (projectId) => {
    setSelectedProjectId(projectId);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  //returns the project object of the currently selected project, or undefined if not found
  const selectedProjectObj = projects.find((p) => p.id === selectedProjectId);

  // Get unique assignees for filter dropdown
  const uniqueAssignees = [...new Map(
    issues
      .filter((i) => i.assigneeId)
      .map((i) => [i.assigneeId, { id: i.assigneeId, name: i.assigneeName || `User #${i.assigneeId}` }])
  ).values()];


const filteredIssues = issues.filter((issue) => {
  // Search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      issue.summary?.toLowerCase().includes(query) ||
      issue.description?.toLowerCase().includes(query);
    
    if (!matchesSearch) return false;
  }

  // Assignee filter
  if (filterAssignee && issue.assigneeId != filterAssignee) {
    return false;
  }

  // Priority filter
  if (filterPriority && issue.priority?.toLowerCase() !== filterPriority.toLowerCase()) {
    return false;
  }
    return true;
  });

  const getHeaderTitle = () => {
    if (currentView === 'dashboard' && selectedProjectObj) {
      return selectedProjectObj.projectName;
    }
    return 'Dashboard';
  };
// Render the dashboard layout
  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        projectCount={projects.length}
        issueCount={filteredIssues.length}
        currentView={currentView}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <div className="dashboard-main">
        <Header
          title={getHeaderTitle()}
          projects={projects}
          selectedProjectId={selectedProjectId}
          onProjectChange={handleProjectChange}
          onCreateProject={() => setShowCreateModal(true)}
          onCreateIssue={() => setShowCreateIssueModal(true)}
          currentView={currentView}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Loading Projects */}
        <div className="dashboard-content">
          {error && <div className="dashboard-error">{error}</div>}
          {loading ? (
            <div className="dashboard-loading">
              <div className="spinner" />
              <p>Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="dashboard-empty">
              <div className="empty-icon">📂</div>
              <h3>No projects yet</h3>
              <p>Create your first project to get started.</p>
              <button
                className="btn-create"
                onClick={() => setShowCreateModal(true)}
              >
                + Create Project
              </button>
            </div>
          ) : (
            /* Kanban View */
            <>
              {/* FILTER BAR — replaces the old project-info-strip */}
              {selectedProjectObj && (
                <div className="filter-bar">
                  <div className="filter-bar-left">
                    <span className="filter-bar-label">Filters</span>
                  </div>

                  <div className="filter-bar-controls">
                    {/* Assignee Filter */}
                    <div className="filter-group">
                      <label htmlFor="filter-assignee">Assignee</label>
                      <select
                        id="filter-assignee"
                        value={filterAssignee}
                        onChange={(e) => setFilterAssignee(e.target.value)}
                      >
                        <option value="">All Assignees</option>
                        {uniqueAssignees.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Priority Filter */}
                    <div className="filter-group">
                      <label htmlFor="filter-priority">Priority</label>
                      <select
                        id="filter-priority"
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                      >
                        <option value="">All Priorities</option>
                        <option value="High">🔴 High</option>
                        <option value="Medium">🟡 Medium</option>
                        <option value="Low">🟢 Low</option>
                      </select>
                    </div>

                    {/* Clear Filters */}
                    {(filterAssignee || filterPriority) && (
                      <button
                        className="btn-clear-filters"
                        onClick={() => {
                          setFilterAssignee('');
                          setFilterPriority('');
                        }}
                      >
                        ✕ Clear
                      </button>
                    )}
                  </div>

                  {/* Active filter count */}
                  {(filterAssignee || filterPriority) && (
                    <div className="filter-bar-summary">
                      Showing <strong>{filteredIssues.length}</strong> of{' '}
                      <strong>{issues.length}</strong> issues
                    </div>
                  )}
                </div>
              )}

              {/* Search results indicator */}
              {searchQuery.trim() && (
                <div className="search-results-indicator">
                  Showing <strong>{filteredIssues.length}</strong> of{' '}
                  <strong>{issues.length}</strong> issues matching "
                  <em>{searchQuery}</em>"
                </div>
              )}

              {/* Kanban Board */}
              {issuesLoading ? (
                <div className="dashboard-loading">
                  <div className="spinner" />
                  <p>Loading issues...</p>
                </div>
              ) : (
                <KanbanBoard issues={filteredIssues} onEditIssue={handleEditIssue} />
              )}
            </>
          )}
        </div>
      </div>

        {/* Modals */}
        
      {showCreateModal && (
        <CreateProjectModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onProjectCreated={async () => {
            await fetchProjects();
          }}
        />
      )}


      {showCreateIssueModal && (
        <CreateIssueModal
          isOpen={showCreateIssueModal}
          onClose={() => setShowCreateIssueModal(false)}
          projectId={selectedProjectId}
          onIssueCreated={handleIssueCreated}
        />
      )}

      {showEditIssueModal && selectedIssue && (
        <EditIssueModal
          isOpen={showEditIssueModal}
          issue={selectedIssue}
          onClose={() => {
            setShowEditIssueModal(false);
            setSelectedIssue(null);
          }}
          onIssueUpdated={handleIssueUpdated}
        />
      )}
    </div>
  );
};

export default OwnerDashboard;
