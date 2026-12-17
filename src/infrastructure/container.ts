import type { Dependencies } from '@/application/dependencies';
import { GetMuralBricks } from '@/application/use-cases/get-mural-bricks';
import { RegisterItemDonation } from '@/application/use-cases/register-item-donation';
import { RegisterMoneyDonation } from '@/application/use-cases/register-money-donation';
import { RegisterVolunteer } from '@/application/use-cases/register-volunteer';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import { RotatingBrickColorPicker } from '@/domain/services/brick-color-picker';
import { InMemoryMuralRepository } from '@/infrastructure/repositories/in-memory-mural-repository';
import {
  InMemoryItemDonationRepository,
  InMemoryMoneyDonationRepository,
  InMemoryVolunteerRepository,
} from '@/infrastructure/repositories/in-memory-save-repository';
import { INITIAL_BRICKS } from '@/infrastructure/seed/initial-bricks';
import { TimestampIdGenerator } from '@/infrastructure/services/timestamp-id-generator';

/**
 * Composition root: o ÚNICO lugar que conhece as implementações concretas.
 * Para ligar a API real, troque os repositórios in-memory por versões HTTP aqui.
 */
export function createDependencies(
  initialBricks: readonly MuralBrick[] = INITIAL_BRICKS,
): Dependencies {
  const muralRepository = new InMemoryMuralRepository(initialBricks);

  return {
    getMuralBricks: new GetMuralBricks(muralRepository),
    registerMoneyDonation: new RegisterMoneyDonation(
      new InMemoryMoneyDonationRepository(),
      muralRepository,
      new RotatingBrickColorPicker(),
      new TimestampIdGenerator(),
    ),
    registerItemDonation: new RegisterItemDonation(
      new InMemoryItemDonationRepository(),
    ),
    registerVolunteer: new RegisterVolunteer(new InMemoryVolunteerRepository()),
  };
}
