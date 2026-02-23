
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginScreen from './components/LoginScreen';
import ProjectOwnerDashboard from './components/ProjectOwnerDashboard';
import SignUpScreen from './components/SignUpScreen';
import AssigneeDashboard from './components/AssigneeDashboard';
import CreateProjectScreen from './components/CreateProjectScreen';
import CreateIssueScreen from './components/CreateIssueScreen';
import ViewIssue from './components/ViewIssue';
import EditIssue from './components/EditIssue';
import NoProjectsScreen from './components/NoProjectsScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/sign-up" element={<SignUpScreen />}/> 
        <Route path="/project-owner" element={<ProjectOwnerDashboard />} />
        <Route path="/no-projects" element={<NoProjectsScreen />} />
        <Route path="/assignee" element={<AssigneeDashboard />} />
        <Route path="/create-project" element={<CreateProjectScreen />} />
        <Route path="/create-issue" element={<CreateIssueScreen />} />
        <Route path="/view-issue/:id" element={<ViewIssue />} />
        <Route path="/edit-issue/:id" element={<EditIssue />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
