// hooks/useAuth.ts

// Import hooks from react-redux for dispatching actions and selecting state
import { useDispatch, useSelector } from 'react-redux';
// Import types for the Redux store's root state and dispatch
import type { RootState, AppDispatch } from '@/redux/store';

// Typed version of useDispatch for use throughout the app
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Typed version of useSelector for use throughout the app
export const useAppSelector = useSelector.withTypes<RootState>();
