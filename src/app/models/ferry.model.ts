import { FerryRoute } from './route.model';
export interface Ferry {
 id: number;
  name: string;
  capacity: number;
  type?: string; // Added optional property to allow 'High-Speed Fastcraft' etc.

}
