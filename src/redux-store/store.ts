// Third-party Imports
import { configureStore } from '@reduxjs/toolkit';

// Slice Imports
import { chatSlice } from '@/redux-store/slices/chat';
import { emailSlice } from '@/redux-store/slices/email';
import { kanbanSlice } from '@/redux-store/slices/kanban';

// Api Imports
import { authService } from './services/auth';
import { fontService } from './services/font';
import { orderService } from './services/order';
import { imageService } from './services/image';
import { elementService } from './services/element';
import { productService } from './services/product';
import { categoryService } from './services/category';
import { templateService } from './services/template';
import { feedbackService } from './services/feedback';

import { integrationService } from './services/integration';
import { elementCategoryService } from './services/elementCategory';
import { templateCategoryService } from './services/templateCategory';

export const store = configureStore({
  reducer: {
    [chatSlice.name]: chatSlice.reducer,
    [emailSlice.name]: chatSlice.reducer,
    [kanbanSlice.name]: chatSlice.reducer,

    [authService.reducerPath]: authService.reducer,
    [fontService.reducerPath]: fontService.reducer,
    [orderService.reducerPath]: orderService.reducer,
    [imageService.reducerPath]: imageService.reducer,
    [elementService.reducerPath]: elementService.reducer,
    [productService.reducerPath]: productService.reducer,
    [categoryService.reducerPath]: categoryService.reducer,
    [templateService.reducerPath]: templateService.reducer,
    [feedbackService.reducerPath]: feedbackService.reducer,

    [integrationService.reducerPath]: integrationService.reducer,
    [elementCategoryService.reducerPath]: elementCategoryService.reducer,
    [templateCategoryService.reducerPath]: templateCategoryService.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }).concat(
      authService.middleware,
      fontService.middleware,
      orderService.middleware,
      imageService.middleware,
      elementService.middleware,
      productService.middleware,
      categoryService.middleware,
      templateService.middleware,
      feedbackService.middleware,

      integrationService.middleware,
      elementCategoryService.middleware,
      templateCategoryService.middleware
    )
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
