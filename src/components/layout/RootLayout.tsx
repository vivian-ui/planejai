import { Outlet } from 'react-router-dom'
import { Header } from '../shared/Header'

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  )
}