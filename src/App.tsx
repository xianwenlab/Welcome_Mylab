import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Research from './pages/Research'
import Publications from './pages/Publications'
import Team from './pages/Team'
import News from './pages/News'
import Platform from './pages/Platform'
import { DataProvider, useData } from './data/DataContext'
import EditToolbar from './components/EditToolbar'
import Petals from './components/Petals'

function Shell() {
  const { editMode } = useData()
  return (
    <div className={editMode ? 'pb-20' : ''}>
      <Petals />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/team" element={<Team />} />
          <Route path="/news" element={<News />} />
          <Route path="/platform" element={<Platform />} />
        </Route>
      </Routes>
      <EditToolbar />
    </div>
  )
}

export default function App() {
  return (
    <DataProvider>
      <Shell />
    </DataProvider>
  )
}
