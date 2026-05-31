import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3n from 'aws-cdk-lib/aws-s3-notifications';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';

// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    //IAM Role
    const retailRole = new iam.Role(this, 'RetailRole', {
      roleName : 'RetailRole',
      description : 'Lambda Role to access S3 and DynamoDB',
      assumedBy : new iam.ServicePrincipal('lambda.amazonaws.com')
    });

    retailRole.addManagedPolicy(iam.ManagedPolicy.fromAwsManagedPolicyName('Amazons3FullAccess'));
    retailRole.addManagedPolicy(iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonDynamoDBFullAccess'));
    retailRole.addManagedPolicy(iam.ManagedPolicy.fromAwsManagedPolicyName('CloudWatchFullAccess'));

    //Lambda Function 
    const retailLambda = new lambda.Function(this, 'RetailLambda-LogicalID', {
      functionName : 'RetailLambdaDemo',
      role : retailRole,
      handler : 'lambda_function.lambda_handler',
      runtime : lambda.Runtime.PYTHON_3_10,
      code : lambda.Code.fromAsset('../services/')
    })

    retailLambda.node.addDependency(retailRole);

    //S3 Bucket
    const retailBucket = new s3.Bucket(this, 'RetailBucket-LogicalID', {
      bucketName : 'retail-demo-bucket-2024'
    }); 
  
    //S3 Notification to trigger Lambda
    retailBucket.addEventNotification(s3.EventType.OBJECT_CREATED, new s3n.LambdaDestination(retailLambda));
  
    //dynamoDB Table
    const retailTable = new dynamodb.Table(this, 'RetailTable-LogicalID', {
      tableName : 'RetailDemoTable',
      partitionKey : {
        name : 'CustomerName',
        type : dynamodb.AttributeType.STRING
      }
    })
  }
}
