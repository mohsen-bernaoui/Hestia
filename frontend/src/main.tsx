import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import './css/style.css';
import './css/satoshi.css';

import 'flatpickr/dist/flatpickr.min.css';
import App from './App';
import { store } from './app/store'
import {Provider, useSelector} from 'react-redux'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { socket, SocketContext } from './SocketContext';
import { installApiAuth } from './app/apiAuth';
import { GOOGLE_CLIENT_ID } from './app/config';




installApiAuth();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <Provider store={store}>
      <SocketContext.Provider value={socket}>
      <BrowserRouter>
          <Routes>
              <Route path="/*" element={<App/>}/>
              
          </Routes>
      </BrowserRouter>
      </SocketContext.Provider>
    </Provider>
    </GoogleOAuthProvider>
  </React.StrictMode>,
);