HMS Frontend Full Package
=========================

This archive includes three dockerized frontend skeletons and a sample GitHub Actions workflow:

1) react/         - Minimal React app (ready to build and serve with nginx)
2) angular/       - Angular skeleton (placeholder; replace with real Angular project files)
3) vue/           - Vue skeleton (placeholder; replace with real Vue project files)
4) .github/workflows/ci-cd.yml - GitHub Actions example that builds & pushes the React docker image, then deploys via SSH to a server

How to use (React example)
--------------------------
cd react
docker-compose up --build -d
Open http://localhost:3000

GitHub Actions notes
--------------------
- Add the following secrets to your GitHub repository:
  - DOCKERHUB_USERNAME
  - DOCKERHUB_TOKEN
  - DEPLOY_SERVER
  - DEPLOY_USER
  - SSH_PRIVATE_KEY
  - KNOWN_HOSTS (optional)

Customize the workflow to build/push other images (angular/vue) if needed.

Files were generated automatically for you. Replace placeholder code with your real frontend before production.

