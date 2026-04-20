import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Home } from './pages/Home'
import { VolunteerHub } from './pages/VolunteerHub'
import { RewardsStore } from './pages/RewardsStore'
import { RecognitionFeed } from './pages/RecognitionFeed'
import { Profile } from './pages/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/volunteer" element={<VolunteerHub />} />
          <Route path="/rewards" element={<RewardsStore />} />
          <Route path="/feed" element={<RecognitionFeed />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
