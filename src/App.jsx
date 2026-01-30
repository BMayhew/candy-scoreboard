import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProjectorView from './components/ProjectorView.jsx';
import ManagerView from './components/ManagerView.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectorView />} />
        <Route path="/manage" element={<ManagerView />} />
      </Routes>
    </BrowserRouter>
  );
}
