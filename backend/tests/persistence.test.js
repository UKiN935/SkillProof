import test from 'node:test';
import assert from 'node:assert/strict';
import { JsonStore } from '../services/jsonStore.js';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config/env.js';

test('JSON File Persistence Suite', async (t) => {
  const testStore = new JsonStore('test_collection');

  await t.test('Creates collection file automatically and writes/reads items', async () => {
    await testStore.writeAll([
      { id: 'item-1', name: 'First Item', value: 42 },
      { id: 'item-2', name: 'Second Item', value: 99 }
    ]);

    const items = await testStore.readAll();
    assert.equal(items.length, 2);
    assert.equal(items[0].id, 'item-1');
    assert.equal(items[1].name, 'Second Item');
  });

  await t.test('Finds by ID and updates item', async () => {
    const found = await testStore.findById('item-1');
    assert.ok(found);
    assert.equal(found.value, 42);

    const updated = await testStore.update('item-1', { value: 100 });
    assert.equal(updated.value, 100);

    const reread = await testStore.findById('item-1');
    assert.equal(reread.value, 100);
  });

  await t.test('Deletes item and persists update', async () => {
    const deleted = await testStore.delete('item-2');
    assert.equal(deleted, true);

    const remaining = await testStore.readAll();
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0].id, 'item-1');
  });

  // Clean up test file
  t.after(async () => {
    try {
      await fsPromises.unlink(path.join(config.dataDir, 'test_collection.json'));
    } catch (e) {
      // Ignore
    }
  });
});
