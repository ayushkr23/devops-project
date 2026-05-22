# Step-by-Step: Local Jenkins CI/CD Pipeline (No AWS)

Since you are presenting today and AWS is not available, we are running the entire CI/CD pipeline locally on your Windows machine. This proves you understand automated pipelines perfectly!

## Step 1: Push your Code to GitHub
Jenkins needs a place to pull the code from.
1. Go to [GitHub.com](https://github.com) and create a new repository called `devops-notes-app`.
2. Open a terminal in `d:\devOps project` and run:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/devops-notes-app.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Install Jenkins on Windows
1. Download the Jenkins Windows Installer: [https://get.jenkins.io/windows-stable/](https://get.jenkins.io/windows-stable/)
2. Run the `.msi` file to install it. 
   - *Note: It may ask you to install Java JDK 17 if you don't have it. Download and install Java 17 if prompted.*
3. During installation, it's easiest to choose **Run service as LocalSystem**.
4. Once installed, it will automatically open `http://localhost:8080` in your browser.
5. It will ask for an Administrator Password. The screen will tell you exactly where the file is located on your computer (usually `C:\Program Files\Jenkins\secrets\initialAdminPassword`). Open that file with Notepad, copy the password, and paste it into the browser.
6. Click **Install suggested plugins** and create your admin user account.

## Step 3: Create the Pipeline
1. On the Jenkins Dashboard, click **New Item** on the left menu.
2. Enter the name: `Local-Notes-App-Pipeline`.
3. Select **Pipeline** and click **OK**.
4. Scroll down to the **Pipeline** section at the bottom.
5. In the **Definition** dropdown, select **Pipeline script from SCM**. (SCM means Source Control Management - GitHub).
6. In the **SCM** dropdown, select **Git**.
7. In **Repository URL**, paste your GitHub link (e.g., `https://github.com/YOUR_USERNAME/devops-notes-app.git`).
8. Under **Branches to build**, change `*/master` to `*/main`.
9. The Script Path should say `Jenkinsfile`.
10. Click **Save**.

## Step 4: Run the Live Pipeline!
1. You are now on your Pipeline's page. On the left menu, click **Build Now**.
2. You will see a build start under "Build History". Click on the blinking dot or the build number to see the logs.
3. **What Jenkins is doing:**
   - It downloads your code from GitHub.
   - It runs `npm install`.
   - It runs the automated Jest tests (`npm test`).
   - It "Deploys" the app by starting it locally on your computer.

## Step 5: The Presentation
- Show the evaluator the green checkboxes in the Jenkins dashboard proving the pipeline passed.
- Open `http://localhost:3000` to show them the app was successfully deployed by Jenkins!
- Explain: *"To demonstrate the CI/CD flow today without AWS, I configured Jenkins locally. It automatically pulls my code from GitHub, tests it, and deploys it to a local staging environment."*
