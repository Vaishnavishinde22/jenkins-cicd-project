pipeline {

    agent any

    tools {
        nodejs 'NodeJS-22'
    }



    stages {

        stage('Build') {
            steps {
                echo 'Starting application build...'
                sh 'npm install'
                echo 'Build completed successfully!'
            }
        }

        stage('Test') {
            steps {
                echo 'Running application tests...'
                sh 'npm test'
                echo 'Tests passed successfully!'
            }
        }

        stage('Deploy') {
            steps {

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {

                    sh '''
                        echo "Building Docker image..."

                        docker build -t "$DOCKERHUB_USERNAME/jenkins-cicd-project:latest" .

                        echo "Logging in to Docker Hub..."

                        echo "$DOCKERHUB_TOKEN" | docker login \
                        --username "$DOCKERHUB_USERNAME" \
                        --password-stdin

                        echo "Pushing Docker image..."

                        docker push "$DOCKERHUB_USERNAME/jenkins-cicd-project:latest"

                        docker logout
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Jenkins CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Jenkins CI/CD Pipeline failed. Check console output.'
        }
    }
}
