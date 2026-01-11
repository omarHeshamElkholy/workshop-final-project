# DevOps Workshop Final Project

Welcome to the Final Project for the DevOps Workshop! This project is designed to help you synthesize everything you've learned about containerization, orchestration, IaC, CI/CD, and monitoring.

## 🚀 Quick Start

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd devops-final-project
   ```
2. **Explore the Docs**:
   - [Full Project Documentation](docs/PROJECT_DOCUMENTATION.md)
   - [Student Checklist](docs/STUDENT_CHECKLIST.md)
   - [Grading Rubric](docs/GRADING_RUBRIC.md)

## 🏗️ Project Structure

```text
.
├── app/                # Node.js Application
│   ├── src/            # Source code
│   └── package.json    # Dependencies
├── k8s/                # Kubernetes Manifests
├── terraform/          # Infrastructure as Code (AWS Path)
├── .github/workflows/  # CI/CD Pipelines
├── monitoring/         # Prometheus & Grafana configs
└── docs/               # Project Documentation
```

## 🛠️ Technology Stack

- **App**: Node.js, Express
- **Containerization**: Docker
- **Orchestration**: Kubernetes (Minikube or AWS EKS)
- **IaC**: Terraform (for AWS Path)
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus & Grafana

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Minikube](https://minikube.sigs.k8s.k8s/docs/start/) (for local path)
- [AWS CLI](https://aws.amazon.com/cli/) & [Terraform](https://www.terraform.io/downloads) (for cloud path)

---

> [!TIP]
> Use the [Student Checklist](docs/STUDENT_CHECKLIST.md) to track your progress throughout the project!
