import { importTypes } from '@rancher/auto-import';
import { IExtension, CardLocation } from '@shell/core/types';

// Init the package
export default function(plugin: IExtension): void {
  // Auto-import model, detail, edit from the folders
  importTypes(plugin);

  // Provide plugin metadata from package.json
  plugin.metadata = require('./package.json');

 // 1. Operations banner
  plugin.addCard(
    CardLocation.CLUSTER_DASHBOARD_CARD,
    { cluster: ['local'] },
    {
      label: 'ops-banner',
      weight: 100,
      component: () => import('./components/OpsBanner.vue'),
    }
  );

  // 2. Interactive kubectl cheat sheet
  plugin.addCard(
    CardLocation.CLUSTER_DASHBOARD_CARD,
    { cluster: ['local'] },
    {
      label: 'kubectl-cheat-sheet',
      weight: 90,
      component: () => import('./components/KubectlCheatSheet.vue'),
    }
  );

  // 3. Corporate links grid
  plugin.addCard(
    CardLocation.CLUSTER_DASHBOARD_CARD,
    { cluster: ['local'] },
    {
      label: 'corporate-launchpad',
      weight: 80,
      component: () => import('./components/CorporateLaunchPad.vue'),
    }
  );
}
