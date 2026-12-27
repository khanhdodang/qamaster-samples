import type { APIRequestContext } from '@playwright/test';
export class RecordsClient {
  constructor(
    private request: APIRequestContext,
    private base: string,
  ) {}
  create(data: { id: string; name: string }) {
    return this.request.post(this.base + '/records', { data });
  }
  list() {
    return this.request.get(this.base + '/records');
  }
}
