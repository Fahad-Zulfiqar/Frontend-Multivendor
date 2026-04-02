import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { api } from "./api/api";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";

// Persist configuration - only whitelist auth and cart
const persistConfig = {
  key: "root",
  storage,
  version: 1,
  whitelist: ["auth", "cart"],
};

// Create a separate reducer for persisted slices only
const persistableReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
});

const persistedReducer = persistReducer(persistConfig, persistableReducer);

const store = configureStore({
  reducer: {
    persistedState: persistedReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
