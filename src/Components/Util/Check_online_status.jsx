import { useState } from 'react'
import React from 'react'

function Check_online_status() {
    const [isOnline,setIsOnline]=useState(navigator.onLine);
      window.addEventListener('online',()=>{
        setIsOnline(true);
        });
        window.addEventListener('offline',()=>{
        setIsOnline(false);
        });

    return isOnline;
}

export default Check_online_status
