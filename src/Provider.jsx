"use client"


import React from 'react'
import { SessionProvider } from 'next-auth/react';
import ContaxtProvaydar from './Contaxt/Contaxt';

const Provider = ({children}  ) => {
  return (
    <SessionProvider>
      <ContaxtProvaydar>
        {children}
      </ContaxtProvaydar>  
    </SessionProvider>
  )
}

export default Provider