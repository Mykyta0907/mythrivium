"use client";

import { useCallback, useState } from "react";


export const useToggle = () => {
  const [state, setState] = useState(false);

  const toggleModal = useCallback(() => setState((prev) => !prev), []);


  return { toggleModal, state };
};