# AWS Infrastructure Setup Guide

This guide provides the manual steps to set up the AWS infrastructure required for this project, satisfying the "AWS Infrastructure Setup" and "Deployment & Production Architecture" rubric criteria.

## 1. VPC & Networking Setup
1. Go to the **VPC Console** in AWS.
2. Click **Create VPC**, name it `devops-vpc`, and assign an IPv4 CIDR block (e.g., `10.0.0.0/16`).
3. Create a **Public Subnet** (`10.0.1.0/24`) and attach it to the VPC.
4. Create an **Internet Gateway (IGW)** and attach it to the VPC.
5. Create a **Route Table**, add a route to `0.0.0.0/0` targeting the IGW, and associate it with your Public Subnet.

## 2. EC2 Instance Setup
1. Go to the **EC2 Console** and click **Launch Instance**.
2. **AMI:** Choose **Amazon Linux 2023** or **Ubuntu 22.04 LTS**.
3. **Instance Type:** `t2.micro` (Free Tier eligible).
4. **Key Pair:** Create a new key pair (e.g., `devops-key.pem`) and download it securely.
5. **Network Settings:**
   - Select the `devops-vpc` and the Public Subnet.
   - Auto-assign Public IP: **Enable**.
   - **Security Group:** Create a new Security Group (`devops-sg`) allowing:
     - **SSH (Port 22)** from your IP (or Anywhere, though less secure).
     - **HTTP (Port 80)** from Anywhere.
     - **Custom TCP (Port 3000)** from Anywhere (for the Node app).

## 3. S3 Bucket (Artifacts & Backups)
1. Go to the **S3 Console** and click **Create bucket**.
2. Name it uniquely (e.g., `devops-notes-backups-12345`).
3. Leave default settings (Block all public access) and create.

## 4. IAM Roles & Security
1. Go to the **IAM Console** -> **Roles** -> **Create Role**.
2. Select **AWS Service**, then **EC2**.
3. Attach the `AmazonS3ReadOnlyAccess` policy (Least Privilege Principle).
4. Name the role `EC2-S3-Access-Role`.
5. Go back to your EC2 instance, Actions -> Security -> Modify IAM Role, and attach this role.

## 5. Application Load Balancer (ALB) & Auto Scaling (High Availability)
*Note: For a simple demonstration, one EC2 instance is fine. To show High Availability, follow these steps:*
1. **Target Group:** Create a target group for Port 3000 and register your EC2 instance.
2. **Load Balancer:** Create an Application Load Balancer in your VPC, listen on Port 80, and forward to the Target Group.
3. **Launch Template:** Create a template from your EC2 instance.
4. **Auto Scaling Group (ASG):** Create an ASG using the template, set Desired Capacity to 2, and attach it to the ALB.

## Server Provisioning Commands
Once SSHed into the EC2 instance, run these commands to prepare it for Jenkins deployment:
```bash
# Update and install Node.js & Git
sudo yum update -y
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs git

# Install PM2 (Process Manager for Node)
sudo npm install -g pm2

# Create directory
sudo mkdir -p /var/www/devops-project
sudo chown -R ec2-user:ec2-user /var/www/devops-project
```
