import { createRoot } from 'react-dom/client';
import '@/index.css';
import { Provider } from 'react-redux';
import { Bounce, ToastContainer } from 'react-toastify';
import App from '@App.tsx';
import store from '@store/store';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
      transition={Bounce}
    />
  </Provider>
);
