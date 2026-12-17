import { useEffect, useRef, useState } from "react";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://127.0.0.1:8000/ws/alerts";

export default function useAlertSocket(onAlert) {
  const socketRef = useRef(null);
  const reconnectRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let stopped = false;

    const connect = () => {
      if (stopped) return;
      const socket = new WebSocket(WS_URL);
      socketRef.current = socket;

      socket.onopen = () => setConnected(true);

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onAlert?.(data);
          window.dispatchEvent(new CustomEvent("dataguard:alert", { detail: data }));
        } catch {
          const data = { message: event.data };
          onAlert?.(data);
          window.dispatchEvent(new CustomEvent("dataguard:alert", { detail: data }));
        }
      };

      socket.onclose = () => {
        setConnected(false);
        if (!stopped) reconnectRef.current = window.setTimeout(connect, 3000);
      };

      socket.onerror = () => socket.close();
    };

    connect();

    return () => {
      stopped = true;
      window.clearTimeout(reconnectRef.current);
      socketRef.current?.close();
    };
  }, [onAlert]);

  return { connected };
}
