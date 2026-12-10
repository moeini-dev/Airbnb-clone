'use client';

import { useEffect } from "react";
import EmptyState from "./components/EmptyState";

interface ErrorStateProps {
  error: Error;
}

function ErrorState({
  error
}: ErrorStateProps) {

  useEffect(() => {
    console.error('ERROR PAGE: ', error);
  }, [error]);  
  
  return(
    <EmptyState 
      title="Uh No!"
      subtitle="Sorry! Try again in a minute."
    />
  );
}

export default ErrorState;

