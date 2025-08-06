import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import App from './app/App.tsx'
import ApolloClientProvider from "./app/providers/apollo.tsx";
import {BrowserRouter} from "react-router-dom";
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloClientProvider>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </ApolloClientProvider>
  </StrictMode>,
)