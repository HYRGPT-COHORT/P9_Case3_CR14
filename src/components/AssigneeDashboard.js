import React, { useContext } from 'react'
import NavBar from './NavBar'
import SideNavBar from './SideNavBar'
import { AuthContext } from '../context/AuthContext';
import IssuesForAssignee from './IssuesForAssignee';

const AssigneeDashboard = () => {

  const { user } = useContext(AuthContext);

  return (
    <div style={{ display: 'flex' }}>
      <aside style={{ width: '200px', minHeight: '100vh' }}><SideNavBar /></aside>
      <div style={{ flex: 1 }}>
        <NavBar />
        <main style={{ flex: 1, padding: '0px' }}>
           <IssuesForAssignee assignee={user?.userId} />
        </main>
      </div>
    </div>
  )
}

export default AssigneeDashboard