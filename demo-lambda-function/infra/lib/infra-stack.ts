import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as cloudwatch from 'aws-cdk-lib/aws-cloudwatch';

// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const demolambda = new lambda.Function(this, 'demologicID', {
      handler: 'lambda_function.lambda_handler',
      runtime: lambda.Runtime.PYTHON_3_10,
      code: lambda.Code.fromAsset('../services'),
      functionName: 'demo_CDK_Lambda'

    });

    const democloudwatch = new cloudwatch.Alarm(this, 'demo_cloudwatch_logic_ID', {
      evaluationPeriods: 1,
      threshold: 1,
      metric: demolambda.metricErrors()

    });

    // example resource
    // const queue = new sqs.Queue(this, 'InfraQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
