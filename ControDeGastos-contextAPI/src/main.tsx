import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BudgetProvier } from './context/BudgetContext.tsx' /*El provider solo contiene los datos */
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BudgetProvier>
      <App />
    </BudgetProvier>
  </StrictMode>,
)
