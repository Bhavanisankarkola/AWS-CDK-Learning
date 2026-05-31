#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { iamStack } from '../lib/iam-stack';
import { s3Stack } from '../lib/s3-stack';

const app = new cdk.App();
new iamStack(app, 'iamStack', {

});

new s3Stack(app, 's3Stack', {

});

