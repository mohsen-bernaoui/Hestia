import React from 'react';
import socketio from 'socket.io-client';
import { API_URL } from './app/config';
import { store } from './app/store';

// The server reads who is connecting from the access token.
export const socket = socketio(API_URL, {
  autoConnect: false,
  auth: (send) => send({ token: store.getState().auth.token }),
});

let signedInAs: string | null = null;
store.subscribe(() => {
  const { token, username } = store.getState().auth;
  const next = token ? username : null;
  if (next === signedInAs) return;
  signedInAs = next;
  socket.disconnect();
  if (next) socket.connect();
});

export const SocketContext = React.createContext<any>(null);
