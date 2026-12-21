export interface KubectlCommand {
  id: string;
  category: 'Pods' | 'Deployments' | 'Networking' | 'Debug';
  label: string;
  command: string;
}

export const KUBECTL_COMMANDS: KubectlCommand[] = [
  {
    id: 'pods-all',
    category: 'Pods',
    label: 'List all pods with node and IP',
    command: 'kubectl get pods -A -o wide',
  },
  {
    id: 'pods-logs-prev',
    category: 'Pods',
    label: 'View logs from previous crashed container',
    command: 'kubectl logs <pod-name> -n <namespace> --previous',
  },
  {
    id: 'pods-exec',
    category: 'Pods',
    label: 'Open an interactive shell inside a pod',
    command: 'kubectl exec -it <pod-name> -n <namespace> -- /bin/sh',
  },
  {
    id: 'deploy-status',
    category: 'Deployments',
    label: 'Check rollout status of a deployment',
    command: 'kubectl rollout status deployment/<deploy-name> -n <namespace>',
  },
  {
    id: 'deploy-restart',
    category: 'Deployments',
    label: 'Trigger a rolling restart of a deployment',
    command: 'kubectl rollout restart deployment/<deploy-name> -n <namespace>',
  },
  {
    id: 'net-services',
    category: 'Networking',
    label: 'List services and active endpoints',
    command: 'kubectl get svc,ep -A',
  },
  {
    id: 'debug-events',
    category: 'Debug',
    label: 'Show latest cluster events sorted by time',
    command: 'kubectl get events -A --sort-by=.lastTimestamp | tail -n 20',
  },
  {
    id: 'debug-top',
    category: 'Debug',
    label: 'Check CPU and memory usage per pod',
    command: 'kubectl top pods -A --sort-by=memory',
  },
];