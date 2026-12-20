import CameraGrid from '@/components/CameraGrid';
import { getAllCameras } from '@/lib/cameras';

export default function ShopPage() {
  const cameras = getAllCameras();
  return <CameraGrid cameras={cameras} />;
}