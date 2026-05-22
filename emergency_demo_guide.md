# Emergency Presentation Guide (No AWS)

Since your AWS account isn't activated and you present **TODAY**, here is exactly how to save your presentation and still aim for a 9/10 or 10/10!

## The Strategy: "The Staging Environment Pivot"
You will tell your evaluator:
> *"My AWS account is currently locked in the 24-hour verification process. However, as a DevOps engineer, I built a local staging environment to prove my CI/CD pipeline works. I have also fully documented the AWS architecture we will migrate to once the account activates."*

This shows problem-solving, which evaluators love!

---

## Step 1: Get the App Running Locally (Your "Live" Demo)
You will use your own computer as the "Server".
1. Open a terminal in `d:\devOps project`.
2. Run: `npm install`
3. Run: `npm start`
4. Open your browser to `http://localhost:3000`. Keep this running during your presentation so you can show the app working!

## Step 2: Show the GitHub Repository (2 Marks)
Make sure your code is pushed to GitHub.
1. Show them your `main` and `develop` branches.
2. Explain: *"I use feature branches and Pull Requests to ensure code quality before it hits production."*

## Step 3: Show the CI/CD Pipeline (2 Marks)
Even if you don't have Jenkins installed right now, show them the **`Jenkinsfile`** in your code editor.
1. Open `Jenkinsfile`.
2. Say: *"Here is my declarative Jenkins pipeline. It checks out the code, installs dependencies, runs automated Jest tests, and is configured to securely SSH into an AWS EC2 instance. Because AWS is pending, I ran the tests locally today."*
3. **Run the tests live for them:** Open a new terminal and run `npm test`. Showing the tests passing live proves the "Test" stage of your pipeline works.

## Step 4: Claim the AWS Marks (2 Marks)
How do you get AWS marks without AWS? You show your documentation!
1. Open the `aws_setup_guide.md` we created.
2. Say: *"While waiting for AWS, I designed and documented the exact cloud architecture. We are using a custom VPC, an Application Load Balancer for high availability, and an Auto Scaling Group of EC2 instances. Security Groups are locked down to Port 80 and 22."*
3. Open `project_plan.md` to show your architecture and Agile sprint planning.

## Step 5: If They Demand a "Live Public Link" (Optional but Recommended)
If you absolutely must show a public URL today, you can deploy your app for free in 2 minutes using **Render.com**:
1. Go to [Render.com](https://render.com) and sign in with GitHub.
2. Click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Set the Build Command to `npm install` and Start Command to `npm start`.
5. Click **Deploy**. In 2 minutes, you will have a live public URL (e.g., `https://devops-notes.onrender.com`) to show the evaluator!
