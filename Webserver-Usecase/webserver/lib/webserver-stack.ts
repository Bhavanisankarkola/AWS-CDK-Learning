import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2'
import {readFileSync} from 'fs'
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class WebserverStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const demoVPC = new ec2.Vpc(this, 'demo_VPC_ID', {
      vpcName : 'demoVPC',
      ipAddresses : ec2.IpAddresses.cidr('10.0.0.0/16'),
      natGateways : 0,
    });

    const demoSG = new ec2.SecurityGroup(this, 'demo_SG_ID', {
      vpc : demoVPC,
      securityGroupName : "demoSG-1",
      description : 'Allow all http traffic',
      allowAllOutbound : true    
    })
    //security group 
    demoSG.addIngressRule(ec2.Peer.anyIpv4(), ec2.Port.tcp(80), 'Allow http traffic');

    //EC2 Instance
    const demoEC2 = new ec2.Instance(this, 'dem0_EC2_ID', {
      vpc : demoVPC,
      vpcSubnets : {subnetType:ec2.SubnetType.PUBLIC},
      securityGroup : demoSG,
      instanceType : new ec2.InstanceType('t3.micro'),
      machineImage : ec2.MachineImage.latestAmazonLinux2(),
      keyName: 'Demo_Keypair' 
    })
      
    //userdata
      const userData = readFileSync('./lib/userdata.sh', 'utf-8');
        demoEC2.addUserData(userData);


    
  }
}
