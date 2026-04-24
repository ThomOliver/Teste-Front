import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider }
from './providers/AuthProvider'

import './index.css'

import {
  QueryClientProvider,
} from '@tanstack/react-query'

import { queryClient }
  from './providers/queryClient'

import AppRoutes
  from './routes'

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <QueryClientProvider
      client={queryClient}
    >
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
)