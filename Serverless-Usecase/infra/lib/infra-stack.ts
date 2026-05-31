import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3'
import * as iam from 'aws-cdk-lib/aws-iam'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import * as apigateway from 'aws-cdk-lib/aws-apigateway'
import { ApiGateway } from 'aws-cdk-lib/aws-events-targets';
import { RestApi } from 'aws-cdk-lib/aws-apigateway';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here
    //S3 Bucket
    const balancestatusbucket = new s3.Bucket(this, 'S3_bucket_logic_Id', {
      bucketName: 'balancestatus0902'
    });

    //IAM Role
    const balancestatusIamRole = new iam.Role(this, 'Iam_balance_role_id', {
      roleName : 'banking-lambda-role',
      description : 'Role for lambda to access s3 bucket',
      assumedBy : new iam.ServicePrincipal('lambda')
    });
    balancestatusIamRole.addManagedPolicy(iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonS3FullAccess'));

    //Lambda Function
    const balancestatuslambdafunction = new lambda.Function(this, "balance_status_lambda_id", {
      handler : 'lambda_function.lambda_handler',
      runtime : lambda.Runtime.PYTHON_3_10,
      code : lambda.Code.fromAsset("../services"),
      role : balancestatusIamRole,
      functionName : 'Balance_Status_lambda_function'

    });

    //API Gateway
    const bankingrestapi = new apigateway.LambdaRestApi(this, "banking_rest_api_id", {
      handler : balancestatuslambdafunction,
      restApiName : 'bankingrestapi',
      deploy : true,
      proxy : false
    });

    const bankstatus = bankingrestapi.root.addResource('bankstatus');
    bankstatus.addMethod('GET');


  }
}
