import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { promisify } from 'node:util';

const execute = promisify(execFile);

describe('AppController (e2e)', () => {
  it('/ (GET)', async () => {
    // Run the actual Nest app and MongoDB driver outside Jest's VM realm.
    const { stdout } = await execute(process.execPath, [join(__dirname, 'legacy-app-probe.cjs')], { timeout: 45000 });
    expect(JSON.parse(stdout)).toEqual({ status: 200, text: 'Hello World!' });
  }, 50000);
});
