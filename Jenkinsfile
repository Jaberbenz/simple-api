pipeline {
  agent any
  options {
    skipDefaultCheckout(true)
  }
  environment {
    DOCKER_IMAGE = 'jaber301299/simple-api:latest'
    CONTAINER_NAME = 'simple-api'
    PORT = '3000'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('CI - Install & Test') {
      steps {
        sh '''
          bash -l -c "
            set -e
            echo "Installing dependencies..."
            npm install
            
            echo "Running tests..."
            npm test
            
            echo "Checking required files..."
            test -f server.js
            test -f package.json
          "
        '''
      }
    }

    stage('CD - Build & Push Docker') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'docker-hub-cred', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            # Docker login
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin

            # Build la nouvelle image avec le code à jour
            docker build -t ${DOCKER_IMAGE} .

            # Push vers Docker Hub
            docker push ${DOCKER_IMAGE}
          '''
        }
      }
    }

    stage('CD - Deploy Docker') {
      steps {
        sh '''
          # Arrête et supprime le conteneur existant
          docker stop ${CONTAINER_NAME} || true
          docker rm ${CONTAINER_NAME} || true

          # Pull la nouvelle image depuis Docker Hub
          docker pull ${DOCKER_IMAGE}

          # Lance le conteneur avec les variables d'environnement
          docker run -d \
            --name ${CONTAINER_NAME} \
            -p ${PORT}:3000 \
            -e PORT=3000 \
            ${DOCKER_IMAGE}

          # Affiche les logs
          docker logs ${CONTAINER_NAME}
        '''
      }
    }
  }

  post {
    always {
      cleanWs()
    }
    success {
      echo "✅ Deployment successful!"
    }
    failure {
      echo "❌ Deployment failed!"
    }
  }
}
