import { useState, useEffect } from "react";

export const useImageLoad = (src: string | null) => {
  const [state, setState] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'

  useEffect(() => {
    if (!src) {
      setState("idle");
      return;
    }
    setState("loading");
  }, [src]);

  const handleLoad = () => setState("success");
  const handleError = () => setState("error");

  return {
    state,
    src: state === "error" ? "/images/no_poster.jpg" : src,
    onLoad: handleLoad,
    onError: handleError,
    isLoading: state === "loading",
    isError: state === "error",
  };
};
