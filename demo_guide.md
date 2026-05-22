# DevOps Project Demonstration & Viva Guide

This guide will help you prepare for the project presentation and Viva for your DevOps project. It outlines the key concepts you need to explain to secure the full 10 marks.

## 1. Project Planning & SDLC (1 Mark)
**What to show:** Open `project_plan.md` or a mock Jira board.
**What to say:** "We used an Agile methodology with a 2-week sprint cycle. Sprint 1 focused on building the Node.js application and setting up the CI pipeline. Sprint 2 focused on AWS infrastructure and the CD deployment pipeline."

## 2. Git & Version Control (2 Marks)
**What to show:** Your GitHub repository showing branches (`main`, `develop`) and Pull Requests.
**What to say:** "I followed a standard Git Flow. I developed features on a `feature` branch, merged into `develop` for staging tests, and finally created a Pull Request to merge into `main` for production release. This ensures no broken code is directly pushed to production."

## 3. CI/CD Pipeline (2 Marks)
**What to show:** Jenkins dashboard, specifically the Blue Ocean pipeline view showing the stages (Checkout -> Install -> Test -> Deploy). Also show the `Jenkinsfile`.
**What to say:** "I used a declarative Jenkins pipeline. When a developer pushes to the `main` branch, Jenkins automatically pulls the code, installs dependencies, and runs automated Jest tests. If tests pass, it deploys the new code to the EC2 server."

## 4. AWS Infrastructure Setup (2 Marks)
**What to show:** AWS Console (VPC, EC2 instances, S3 bucket, Security Groups).
**What to say:** "I set up a custom VPC with an Internet Gateway. The application is hosted on an Amazon Linux EC2 instance. The Security Group only allows SSH access from my IP for security, and opens Port 80 for web traffic. I also provisioned an S3 bucket for storing application assets and backups."

## 5. Deployment & Architecture (1 Mark)
**What to show:** Load Balancer configuration in AWS (if implemented) or explain the architecture diagram.
**What to say:** "To ensure high availability, the architecture includes an Application Load Balancer distributing traffic to an Auto Scaling Group of EC2 instances. This separates the environment and ensures the app stays online even during high traffic."

## 6. Security & Best Practices (1 Mark)
**What to show:** IAM Roles attached to the EC2 instance, Jenkins Credentials page.
**What to say:** "Security is critical. Instead of hardcoding AWS credentials in my application, I assigned an IAM Role to the EC2 instance granting least privilege access to S3. For Jenkins, the SSH keys used to connect to the EC2 server are stored securely in Jenkins Credentials, not in plain text in the Jenkinsfile."

## 7. Troubleshooting / Viva Questions (1 Mark)
**Q: What happens if a developer commits broken code?**
A: "The Jenkins pipeline will fail at the 'Run Tests' stage because the Jest tests will fail. The deployment stage will be skipped, ensuring production is not broken."

**Q: How do you handle secrets?**
A: "Secrets are never committed to Git. I use Jenkins Credentials for pipeline secrets and AWS IAM Roles for infrastructure permissions."

**Q: Why use a Load Balancer if you only have one instance?**
A: "It abstracts the server IP from the client, provides a point for SSL termination, and makes it easy to scale horizontally later by just adding more instances to the target group."
