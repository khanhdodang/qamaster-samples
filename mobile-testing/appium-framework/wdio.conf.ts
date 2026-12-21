import type { Options } from '@wdio/types';
import { browser } from '@wdio/globals';
import { existsSync,mkdirSync } from 'node:fs';
import { mobileConfig } from './src/config.ts';
const target=mobileConfig(process.env);
if (!existsSync(target.capabilities['appium:app'])) throw new Error('Build the demo app first');
mkdirSync('artifacts',{recursive:true});
export const config: Options.Testrunner = {
  runner:'local', hostname:'127.0.0.1', port:target.port, path:'/',
  specs:['./test/bookcart.e2e.ts'], maxInstances:1, capabilities:[target.capabilities],
  framework:'mocha', reporters:['spec',['junit',{outputDir:'./artifacts'}]],
  logLevel:'warn', waitforTimeout:10000, connectionRetryCount:0, connectionRetryTimeout:30000,
  mochaOpts:{ui:'bdd',timeout:60000},
  afterTest: async (_test,_context,{passed})=>{
    if(!passed) await browser.saveScreenshot('./artifacts/failure-'+Date.now()+'.png');
  }
};
