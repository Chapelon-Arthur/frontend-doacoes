import { createDependencies } from '@/infrastructure/container';
import { DependenciesProvider } from '@/presentation/providers/dependencies-provider';
import { HomeScreen } from '@/presentation/screens/home-screen';

export default async function HomePage() {
  const { getMuralBricks } = createDependencies();
  const initialBricks = await getMuralBricks.execute();

  return (
    <DependenciesProvider initialBricks={initialBricks}>
      <HomeScreen initialBricks={initialBricks} />
    </DependenciesProvider>
  );
}
