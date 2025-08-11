import { HashRouter, Route, Routes } from 'react-router'
import HomePage from './pages/Home'
import DataManager from './components/admin/DataManager'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<DataManager />} />
      </Routes>
    </HashRouter>
  )
}
