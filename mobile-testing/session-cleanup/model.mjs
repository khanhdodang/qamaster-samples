// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export async function evaluate(flags) {
  let session,
    result = 'create-failed',
    closed = 0,
    cleanup = 'not-needed';
  const driver = {
    create: async () => {
      if (flags.createFails) throw Error('create');
      return { id: 'mock' };
    },
    test: async () => {
      if (flags.testFails) throw Error('test');
    },
    close: async () => {
      closed++;
      if (flags.closeFails) throw Error('close');
    },
  };
  try {
    session = await driver.create();
    result = 'test-failed';
    await driver.test();
    result = 'pass';
  } catch {
  } finally {
    if (session) {
      try {
        await driver.close();
        cleanup = 'closed';
      } catch {
        cleanup = 'failed';
      }
    }
  }
  return { result, closed, cleanup };
}
