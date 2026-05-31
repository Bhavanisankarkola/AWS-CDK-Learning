import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as iam from 'aws-cdk-lib/aws-iam';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class iamStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const DemoRoleS3 = new iam.Role(this, 'DemoRoleS3', {
      roleName: 'DemoRoleS3',
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
    });

  
  }
}
