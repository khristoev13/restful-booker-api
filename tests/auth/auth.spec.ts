import { expect, test } from '../../fixtures/fixtures.helpers';
import { MESSAGES } from '../../test-data/bookings';
import { INVALID_USER } from '../../test-data/users';

test.describe('Authorization', () => {
  test('invalid credentials do not return a token', { tag: '@negative' }, async ({ authApi }) => {
    const response = await authApi.createToken(INVALID_USER);

    // Known API behavior: the status is 200, however, the body displays the error.
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ reason: MESSAGES.badCredentials });
  });
});
