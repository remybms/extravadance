import { SetMetadata } from '@nestjs/common';

export const CLE_ROUTE_PUBLIQUE = 'estRoutePublique';

export const Public = () => SetMetadata(CLE_ROUTE_PUBLIQUE, true);
