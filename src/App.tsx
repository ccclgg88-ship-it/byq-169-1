import { Routes, Route, Navigate } from 'react-router-dom'
import WheelPage from '@/pages/WheelPage'
import AssessmentPage from '@/pages/AssessmentPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<WheelPage />} />
      <Route path="/wheel" element={<WheelPage />} />
      <Route path="/assessment" element={<AssessmentPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
