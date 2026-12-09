'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { MongoClient } = require('mongodb');
const { version } = require('mongodb/package.json');
const lock = require('./package-lock.json');

test('metadata scripts can construct the patched MongoDB client', () => {
  const [major, minor] = version.split('.').map(Number);
  assert.ok(major > 7 || (major === 7 && minor >= 8), version);
  assert.equal(version, lock.packages['node_modules/mongodb'].version);
  assert.doesNotThrow(() => new MongoClient('mongodb://localhost:27017/wekan'));
});
