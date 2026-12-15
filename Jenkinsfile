
pipeline {
    agent any

    stages {

        // Stage 1: Get project from GitHub
        stage('1. Checkout Source Code') {
            steps {
                checkout scm
            }
        }

        // Stage 2: Run Python unit tests
        stage('2. Validate and Test') {
            steps {
                bat '"C:\\Users\\Sunil\\AppData\\Local\\Python\\bin\\python.exe" -m unittest discover -s tests -p "test_*.py" -v'
            }
        }

        // Stage 3: Build Docker image
        stage('3. Build Docker Image') {
            steps {
                bat '"C:\\Users\\Sunil\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe" build -t supermarket-inventory:latest .'
            }
        }

        // Stage 4: Run Docker container
        stage('4. Run Container') {
            steps {
                bat '''
                    "C:\\Users\\Sunil\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe" rm -f supermarket-inventory-web >NUL 2>&1
                    "C:\\Users\\Sunil\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe" run -d --name supermarket-inventory-web -p 8085:80 supermarket-inventory:latest
                '''
            }
        }

        // Stage 5: Check deployment
        stage('5. Deployment Health Check') {
            steps {
                bat '''
                    powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $ok=$false; for($i=0;$i -lt 10;$i++){ try { $r=Invoke-WebRequest -Uri 'http://localhost:8085' -UseBasicParsing -TimeoutSec 3; if($r.StatusCode -eq 200){$ok=$true;break} } catch {}; Start-Sleep -Seconds 3 }; if(-not $ok){exit 1}"
                '''
            }
        }
    }

    post {
        success {
            echo 'Supermarket Inventory deployment successful!'
        }

        failure {
            echo 'Pipeline failed. Check the Console Output.'
        }
    }
}
