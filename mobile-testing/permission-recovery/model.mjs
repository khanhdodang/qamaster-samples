// Original synthetic BookCart testing oracle for lesson 404. No native app or external service.
export function action(permission, requestedFeature) {
  if (!['not-requested', 'granted', 'denied', 'blocked'].includes(permission))
    throw Error('invalid permission state');
  if (!['add-photo', 'home', 'browse'].includes(requestedFeature)) throw Error('invalid feature');
  if (requestedFeature !== 'add-photo') return 'stay';
  return {
    'not-requested': 'request',
    granted: 'open-camera',
    denied: 'show-rationale',
    blocked: 'open-settings',
  }[permission];
}
