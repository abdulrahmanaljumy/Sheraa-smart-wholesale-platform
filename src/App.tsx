import { AppProvider } from '@/store/useAppStore';
import Layout from '@/components/Layout';

function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}

export default App;
