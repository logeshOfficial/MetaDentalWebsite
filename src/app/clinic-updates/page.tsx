import { permanentRedirect } from 'next/navigation';
import { assetPath } from '@/lib/paths';
export default function Updates() {
  permanentRedirect(assetPath('/gpost/'));
}
