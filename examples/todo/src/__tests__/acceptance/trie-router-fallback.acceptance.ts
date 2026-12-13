// Copyright IBM Corp. and LoopBack contributors 2026. All Rights Reserved.
// Node module: @loopback/example-todo
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import {RestApplication, RestBindings, RegExpRouter} from '@loopback/rest';
import {
  Client,
  createRestAppClient,
  expect,
  givenHttpServerConfig,
} from '@loopback/testlab';
import {TrieRouterFallbackController} from '../../controllers/trie-router-fallback.controller';

describe('TrieRouter literal branch fallback reproduction', () => {
  let app: RestApplication | undefined;
  let client: Client;

  afterEach(async () => {
    if (app) await app.stop();
    app = undefined;
  });

  it('returns 404 when the literal branch has no complete route', async () => {
    app = givenApp();
    await app.start();
    client = createRestAppClient(app);

    const response = await client.get('/users/me/posts').expect(404);
    expect(response.body.error.message).to.eql(
      'Endpoint "GET /users/me/posts" not found.',
    );
  });

  it('resolves the parameter route with RegExpRouter', async () => {
    app = givenApp(true);
    await app.start();
    client = createRestAppClient(app);

    await client.get('/users/me/posts').expect(200, {
      route: 'user-posts',
      id: 'me',
    });
  });

  function givenApp(useRegExpRouter = false) {
    const application = new RestApplication({
      rest: givenHttpServerConfig(),
    });
    if (useRegExpRouter) {
      application.bind(RestBindings.ROUTER).toClass(RegExpRouter);
    }
    application.controller(TrieRouterFallbackController);
    return application;
  }
});
