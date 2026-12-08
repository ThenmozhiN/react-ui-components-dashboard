import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout.jsx';
import TodoPage from './TodoPage.jsx'; 
import MultiSelect from './multiselect.jsx'; 
import Counter from './counter.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />, // This loads the sidebar/header/footer frame
    children: [
      {
        index: true, // 👈 CRITICAL: This means "load this component on the base '/' URL"
        element: <TodoPage />
      }, {
        path: 'counter', // 2. Add this path for ://domain.comanalytics
        element: <Counter />
      },
       {
        path: 'multiselect', 
        element: <MultiSelect />
      }
    ]
  }
]);