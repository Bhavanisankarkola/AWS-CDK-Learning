import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as ssm from 'aws-cdk-lib/aws-ssm';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class SsmStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const DemoSSM = new ssm.StringParameter(this, 'DemoSSM-LogicID', {
      parameterName : '/vpc/DemoVPCID',
      stringValue : 'vpc-080fbb69045662650'
    });
  }
}
