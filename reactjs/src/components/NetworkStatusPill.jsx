import React from 'react'
import useOnlineStatus from '../utils/useOnlineStatus'

function NetworkStatusPill() {
   const isOnline = useOnlineStatus();
 
  return (
    <div
      className={`network-pill ${isOnline ? "online-pill" : "offline-pill"}`}
    >
      <span className="network-dot"></span>

      {isOnline ? "Online" : "Offline"}
    </div>
  );
}

export default NetworkStatusPill