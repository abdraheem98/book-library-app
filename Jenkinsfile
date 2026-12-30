pipeline {
    agent any

    tools {
        nodejs 'node20'
    }

    stages {
        stage ('Git Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/abdraheem98/book-library-app.git'
            }
        }

        stage ('Install Backend Dependencies') {
            steps {
                dir('backend') {
                    sh 'npm install'
                }
            }
        }

        stage ('Install Frontend Dependencies') {
            steps {
                dir('frontend-angular') {
                    sh 'npm install'
                }
            }
        }

        stage ('Build Frontend') {
            steps {
                dir('frontend-angular') {
                    sh 'npm run build'
                }
            }
        }

        stage ('Run Backend Tests') {
            steps {
                dir('backend') {
                    sh 'npm test --if-present'
                }
            }
        }

        stage ('Run Frontend Tests') {
            steps {
                dir('frontend-angular') {
                    sh 'npm test -- --watch=false'
                }
            }
        }

        stage ('Success Report') {
            steps {
                echo 'Pipeline succesful'
            }
        }
    }
}