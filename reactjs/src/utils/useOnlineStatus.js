import { useEffect, useState } from "react";

const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(function cb() {
    const handleOnline = () => {
      setIsOnline(true);
    };

    const handleOffline = () => {
      setIsOnline(false)
    };


    // listen event
    window.addEventListener("online",handleOnline);
    window.addEventListener("offline",handleOffline);

    // cleanup
    return () => {
      window.removeEventListener("online",handleOnline);
      window.removeEventListener("offline",handleOffline);
    };
  }, []);


  return isOnline;
};

export default useOnlineStatus;
