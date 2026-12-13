// Copyright IBM Corp. and LoopBack contributors 2026. All Rights Reserved.
// Node module: @loopback/example-todo
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import {get, param} from '@loopback/rest';

export class TrieRouterFallbackController {
  @get('/users/me/settings/{section}')
  getMeSettings(@param.path.string('section') section: string) {
    return {route: 'me-settings', section};
  }

  @get('/users/{id}/posts')
  getUserPosts(@param.path.string('id') id: string) {
    return {route: 'user-posts', id};
  }
}
