# Complete Guide: AWS Live Account & Jenkins Pipeline Setup

This guide will walk you through setting up a live AWS account, running your EC2 instance, and connecting it all together with Jenkins.

---

## Part 1: Getting a Live AWS Account & Running an Instance

### 1. Create an AWS Free Tier Account
If you don't have an AWS account yet, you can get one for free:
1. Go to [aws.amazon.com/free](https://aws.amazon.com/free/).
2. Click **Create a Free Account**.
3. You will need to provide an email, password, and a credit/debit card (AWS uses this to verify identity and prevent spam, but they won't charge you if you stay within the Free Tier limits).
4. Once registered and verified, sign in to the **AWS Management Console**.

### 2. Make Your EC2 Instance Run
Now that you are in the console, let's start the server where your Notes App will live:
1. Search for **EC2** in the top search bar and click it.
2. Click the orange **Launch instance** button.
3. **Name:** Give it a name like `Notes-App-Server`.
4. **OS:** Select **Ubuntu** (22.04 LTS) or **Amazon Linux 2023** (both are Free Tier eligible).
5. **Instance Type:** Keep it as `t2.micro` (Free Tier).
6. **Key Pair:** Click **Create new key pair**. Name it `my-aws-key`, select `.pem`, and click Create. **Save this file somewhere safe on your computer!** You need it to connect to the server.
7. **Network Settings:** 
   - Check the boxes to **Allow SSH traffic**, **Allow HTTP traffic**, and **Allow HTTPS traffic**.
8. Click **Launch instance** at the bottom right.
9. Click on the **Instance ID** to see your running server. Copy the **Public IPv4 address** — this is your server's live IP!

---

## Part 2: Setting up the Jenkins Pipeline

To make the pipeline work, you first need to push your code to GitHub.
1. Create a new repository on [GitHub](https://github.com/).
2. Push your `d:\devOps project` code to that repository.

### 1. Where does Jenkins run?
You have two options:
- **Option A (Recommended for DevOps Projects):** Launch a *second* EC2 instance (just like you did above) and install Jenkins on it. This acts as your dedicated CI/CD server.
- **Option B:** Install Jenkins locally on your Windows machine and use something like `ngrok` to let GitHub talk to it.

Assuming Option A (installing Jenkins on Ubuntu):
1. SSH into your Jenkins EC2 instance.
2. Run these commands to install Java and Jenkins:
   ```bash
   sudo apt update
   sudo apt install fontconfig openjdk-17-jre -y
   sudo wget -O /usr/share/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key
   echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
   sudo apt-get update
   sudo apt-get install jenkins -y
   ```
3. Open your browser and go to `http://<YOUR_JENKINS_EC2_IP>:8080`.
4. Get the admin password by running: `sudo cat /var/lib/jenkins/secrets/initialAdminPassword`.
5. Install the "Suggested Plugins".

### 2. Create the Pipeline in Jenkins
1. On the Jenkins Dashboard, click **New Item**.
2. Enter a name (e.g., `Notes-App-Pipeline`), select **Pipeline**, and click OK.
3. Scroll down to the **Pipeline** section.
4. Change the *Definition* dropdown to **Pipeline script from SCM** (This tells Jenkins to read the `Jenkinsfile` we created!).
5. **SCM:** Select **Git**.
6. **Repository URL:** Paste your GitHub repository URL (e.g., `https://github.com/yourusername/devops-project.git`).
7. **Branch Specifier:** Change `*/master` to `*/main` (since our branch is named main).
8. **Script Path:** Leave it as `Jenkinsfile`.
9. Click **Save**.

### 3. Adding AWS Credentials to Jenkins
Our `Jenkinsfile` needs to securely SSH into your App Server to deploy the code. It needs the `.pem` key you downloaded earlier.
1. In Jenkins, go to **Manage Jenkins** -> **Credentials** -> **System** -> **Global credentials**.
2. Click **Add Credentials**.
3. **Kind:** Select **SSH Username with private key**.
4. **ID:** Type `aws-ssh-key` (This exact name is used in our `Jenkinsfile`).
5. **Username:** Type `ubuntu` (if using Ubuntu) or `ec2-user` (if using Amazon Linux).
6. **Private Key:** Select **Enter directly**, click Add, and paste the *entire* contents of your `.pem` file (open it in Notepad to copy it).
7. Click **Create**.

### 4. Run the Pipeline!
1. Go back to your Pipeline project in Jenkins.
2. Click **Build Now**.
3. Jenkins will reach out to GitHub, download your code, run `npm install` and the tests, and then securely connect to your AWS EC2 instance using the key you provided to deploy the live app!
