import { importTypes } from '@rancher/auto-import';
import { IExtension, CardLocation, PanelLocation, TabLocation } from '@shell/core/types';

// Init the package
export default function(plugin: IExtension): void {
  // Auto-import model, detail, edit from the folders
  importTypes(plugin);

  // Provide plugin metadata from package.json
  plugin.metadata = require('./package.json');

// 1. PANEL: Operations banner at the top of the global About page
  plugin.addPanel(
    PanelLocation.ABOUT_TOP,
    {},
    {
      component: () => import('./components/OpsBanner.vue')
    }
  );

  // 2. CARD: Corporate links on the 'local' Cluster Dashboard
  plugin.addCard(
    CardLocation.CLUSTER_DASHBOARD_CARD,
    { cluster: ['local'] },
    {
      label: 'corporate-launchpad',
      weight: 90,
      component: () => import('./components/CorporateLaunchPad.vue'),
    }
  );

  // 3. TAB: kubectl cheat sheet on both Pod and Deployment detail views
  plugin.addTab(
    TabLocation.RESOURCE_DETAIL_PAGE,
    { resource: ['pod', 'deployment'] },
    {
      label: "Kubectl Cheat Sheet",
      name: "kubectl-cheat-sheet",
      weight: -200,
      component: () => import('./components/KubectlCheatSheet.vue'),
    }
  );
}
