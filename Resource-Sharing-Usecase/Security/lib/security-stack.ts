import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as iam from 'aws-cdk-lib/aws-iam';
// import * as sqs from 'aws-cdk-lib/aws-sqs';


export class SecurityStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'SecurityQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
    const demoEC2Role = new iam.Role(this, 'DemoEC2Role', {
      roleName: 'DemoEC2Role',
      description: 'Role for EC2 instances to access S3 buckets',
      assumedBy: new iam.ServicePrincipal('ec2.amazonaws.com'),
    });

    demoEC2Role.addManagedPolicy(iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonS3FullAccess'));

    //Cfn output to export the role ARN for use in other stacks
    const demoIAMrole = new cdk.CfnOutput(this, 'DemoIAM', {
      value : demoEC2Role.roleArn,
      description : 'The ARN of the DemoEC2Role',
      exportName : 'DemoEC2RoleARN'
     });
     
  }
}
