pipeline {
    agent any

    environment {
        // On a Mac, Jenkins does not see Homebrew tools by default
        PATH = "/opt/homebrew/bin:/usr/local/bin:${env.PATH}"
    }

    stages {
        stage('Build') {
            steps {
                sh 'rm -rf reports'
                sh 'npm ci --prefix backend'
                sh 'npm ci --legacy-peer-deps --prefix frontend'
                sh 'CI=false npm run build --prefix frontend'
                sh 'npm ci --prefix scripts'
                sh 'npm ci --prefix cypress-tests'
            }
        }

        stage('Selenium Tests') {
            steps {
                sh 'node scripts/with-app.js mvn -B -f selenium-tests/pom.xml clean test'
            }
        }

        stage('Cypress Test') {
            steps {
                sh 'node scripts/with-app.js npm test --prefix cypress-tests'
            }
        }

        stage('JMeter Load Tests') {
            steps {
                sh 'node scripts/with-app.js ./jmeter-tests/run.sh'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'selenium-tests/target/surefire-reports/TEST-*.xml, reports/cypress/results.xml'
            archiveArtifacts allowEmptyArchive: true, artifacts: 'reports/**'
            publishHTML(target: [
                reportName: 'Extent Report',
                reportDir: 'reports/selenium',
                reportFiles: 'ExtentReport.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}
