#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { WebserverStack } from '../lib/webserver-stack';

const app = new cdk.App();
new WebserverStack(app, 'WebserverStack', {
  
  env: { account: '434625028199', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});
