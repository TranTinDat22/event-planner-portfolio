// This is a navigate access point for the app

import { NavigateFunction } from "react-router-dom";

// @/constants/navigate.ts
export let navigate: NavigateFunction;

export const setNavigate = (fn: NavigateFunction) => {
    navigate = fn;
};
