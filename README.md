
# DevOps Internship - Task 2

## Project Title
Create a Simple Jenkins Pipeline for CI/CD

## Objective
To create a Jenkins pipeline that automates
the building, testing and deployment of a
Node.js application using Docker.

## Technologies Used
- GitHub
- Jenkins
- Node.js
- Docker
- Docker Hub

## Project Files
1. server.js - Main Node.js application.
2. package.json - Project configuration.
3. Dockerfile - Instructions to build Docker image.
4. Jenkinsfile - Jenkins pipeline instructions.
5. README.md - Project documentation.

## Jenkins Pipeline Stages

### 1. Build
Installs application dependencies using npm.

### 2. Test
Runs the application tests using npm test.

### 3. Deploy
Builds the Docker image and publishes it
to Docker Hub.

## Pipeline Automation
Jenkins will monitor the GitHub repository
and execute the pipeline when new changes
are detected.

## Expected Result
The Node.js application is built, tested
and packaged into a Docker image through
the Jenkins CI/CD pipeline.

## Conclusion
This project demonstrates how Jenkins and
Docker can be used to automate software
building, testing and deployment.
