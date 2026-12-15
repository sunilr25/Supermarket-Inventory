
pipeline {
    agent any

    stages {

        stage('1. Checkout Source Code') {
            steps {
                checkout scm
            }
        }

      
       stage('2. Validate and Test') {
           steps {
               bat '"C:\\Users\\Sunil\\AppData\\Local\\Python\\bin\\python.exe" -m unittest discover -s tests -p "test_*.py" -v'
           }
       }


        stage('3. Build Docker Image') {
            steps {
                bat 'docker build -t supermarket-inventory:latest .'
            }
        }

        stage('4. Run Container') {
            steps {
                bat '''
                    docker rm -f supermarket-inventory-web 2>NUL
                    docker run -d --name supermarket-inventory-web -p 8085:80 supermarket-inventory:latest
                '''
            }
        }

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
