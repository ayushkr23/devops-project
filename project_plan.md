# Project Plan & SDLC (Agile/Scrum)

This project follows an Agile Software Development Life Cycle (SDLC) using a 2-week Sprint structure.

## Sprint 1: Foundation and CI/CD
- **Goal:** Set up the basic application, Git version control, and the automated CI/CD pipeline.
- **Tasks:**
  - `[DEV-01]` Initialize Node.js project and Express server.
  - `[DEV-02]` Build frontend UI for CRUD operations.
  - `[QA-01]` Write Jest unit tests for the API.
  - `[OPS-01]` Create Jenkinsfile for build and test stages.

## Sprint 2: AWS Infrastructure & Deployment
- **Goal:** Provision AWS resources, finalize pipeline deployment stage, and secure the environment.
- **Tasks:**
  - `[OPS-02]` Provision VPC, EC2 instance, and Security Groups.
  - `[OPS-03]` Configure IAM roles and S3 for backups/artifacts.
  - `[OPS-04]` Set up Application Load Balancer and Auto Scaling.
  - `[SEC-01]` Implement least privilege IAM and Jenkins secret management.
  - `[OPS-05]` Update Jenkinsfile with deployment script to AWS.

## DevOps Lifecycle Mapping
1. **Plan:** Defined in this sprint board.
2. **Code:** Node.js, Express, HTML/JS. Git feature branches and Pull Requests.
3. **Build & Test:** Jenkins running `npm install` and `npm test` automatically.
4. **Deploy:** Jenkins SSHing into AWS EC2 and restarting the Node process.
5. **Monitor:** (Future enhancement) CloudWatch and PM2 logging.
