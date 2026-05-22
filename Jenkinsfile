pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Checkout the code from GitHub
                checkout scm
                echo 'Source code checked out successfully.'
            }
        }

        stage('Install Dependencies') {
            steps {
                // Using 'bat' instead of 'sh' because Jenkins is running on Windows
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                // Run Jest unit tests
                bat 'npm test'
            }
        }

        stage('Deploy Locally (Staging)') {
            steps {
                echo 'Deploying to Local Windows Server...'
                
                // For this local demo, we start the server in the background
                // 'start /B' allows Jenkins to finish the job while the Node app keeps running
                bat 'start /B npm start'
                
                echo 'Local Deployment Successful! App is running on http://localhost:3000'
            }
        }
    }
    
    post {
        always {
            echo 'Pipeline Execution Finished.'
        }
        success {
            echo 'Build and Deployment were successful!'
        }
        failure {
            echo 'Pipeline failed. Check the logs.'
        }
    }
}
