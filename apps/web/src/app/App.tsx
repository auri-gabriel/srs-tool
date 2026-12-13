import { AppShell } from './AppShell';
import { useAppController } from './appController';

export function App() {
  return <AppShell controller={useAppController()} />;
}
