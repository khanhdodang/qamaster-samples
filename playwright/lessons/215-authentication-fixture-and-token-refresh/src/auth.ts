import type { APIRequestContext } from '@playwright/test';

// Demonstration client for the fixture's synthetic token-rotation policy only.
export class AuthClient {
  private token = '';
  constructor(
    private base: string,
    private request: APIRequestContext,
  ) {}
  async login() {
    return this.refresh();
  }
  async refresh() {
    const response = await this.request.post(this.base + '/token');
    if (response.status() !== 200) throw new Error('Token request failed');
    const body: unknown = await response.json();
    if (
      typeof body !== 'object' ||
      body === null ||
      !('accessToken' in body) ||
      typeof body.accessToken !== 'string' ||
      !body.accessToken.trim()
    )
      throw new Error('Token response is invalid');
    // Never log the token or dump the response payload.
    this.token = body.accessToken;
    return this.token;
  }
  async privateStatus() {
    const response = await this.request.get(this.base + '/private', {
      ...(this.token ? { headers: { Authorization: 'Bearer ' + this.token } } : {}),
    });
    return response.status();
  }
}
