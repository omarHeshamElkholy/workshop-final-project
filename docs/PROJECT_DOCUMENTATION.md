# DevOps Workshop - Final Project

## Project Overview

This final project integrates all the concepts learned throughout the DevOps workshop. You will containerize a Node.js Express application, deploy it using Kubernetes, implement CI/CD pipelines, and set up monitoring and observability.

> [!IMPORTANT]
> **Choose Your Path:**
> - **Path 1 (Local):** Docker + Minikube - Ideal for understanding core concepts without cloud costs
> - **Path 2 (Cloud):** AWS EKS - Production-grade deployment with cloud infrastructure

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Learning Objectives](#learning-objectives)
3. [Project Structure](#project-structure)
4. [Path 1: Local Deployment (Docker + Minikube)](#path-1-local-deployment)
5. [Path 2: Cloud Deployment (AWS EKS)](#path-2-cloud-deployment)
6. [Bonus Challenges](#bonus-challenges)
7. [Deliverables](#deliverables)
8. [Evaluation Criteria](#evaluation-criteria)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Both Paths
- Git installed and GitHub account
- Basic understanding of command line
- Code editor (VS Code recommended)
- Node.js and npm installed (for local testing)

### Path 1 (Local) - Additional Requirements
- Docker Desktop installed
- Minikube installed
- kubectl installed
- Minimum 8GB RAM available for Docker

### Path 2 (Cloud) - Additional Requirements
- AWS account with appropriate permissions
- AWS CLI installed and configured
- Terraform installed (v1.0+)
- kubectl installed
- Basic understanding of AWS services (EC2, VPC, IAM)

---

## Learning Objectives

By completing this project, you will demonstrate:

1. **Version Control:** Effective use of Git for code management
2. **Containerization:** Building optimized Docker images
3. **Orchestration:** Deploying and managing applications with Kubernetes
4. **Infrastructure as Code:** Provisioning infrastructure using Terraform
5. **CI/CD:** Automating build, test, and deployment pipelines
6. **Observability:** Implementing logging and monitoring solutions
7. **Cloud Services:** Working with AWS services (Path 2 only)

---

## Project Structure

Your repository should follow this structure:

```
devops-final-project/
├── app/
│   ├── src/
│   │   └── index.js
│   ├── package.json
│   └── Dockerfile
├── k8s/
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── configmap.yaml
│   ├── ingress.yaml (optional)
│   └── namespace.yaml
├── terraform/ (Path 2 only)
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── terraform.tfvars
├── .github/
│   └── workflows/
│       └── ci-cd.yaml
├── monitoring/
│   ├── prometheus-config.yaml
│   └── grafana-dashboard.json
├── docs/
│   ├── SETUP.md
│   └── ARCHITECTURE.md
└── README.md
```

---

## Path 1: Local Deployment

### Overview
Deploy the Express application locally using Docker and Minikube, simulating a production Kubernetes environment on your machine.

### Step 1: Repository Setup

1. **Fork or Clone the Starter Repository**
   ```bash
   git clone <starter-repo-url>
   cd devops-final-project
   ```

2. **Create a new branch for your work**
   ```bash
   git checkout -b develop
   ```

### Step 2: Dockerize the Application

Create a Dockerfile in the `app/` directory that meets these requirements:

**Requirements:**
- Use multi-stage build to optimize image size
- Use an appropriate Node.js base image (consider Alpine for smaller size)
- Install dependencies efficiently
- Run the application as a non-root user for security
- Expose the correct port (application runs on port 3000)
- Set appropriate working directory
- Create a .dockerignore file to exclude unnecessary files

**Testing:**
1. Build your Docker image with a proper tag
2. Run the container locally and verify it's accessible at http://localhost:3000
3. Test all application endpoints
4. Check that the health endpoint returns proper status
5. Verify the image size is reasonable (aim for < 200MB)

> [!TIP]
> Use `.dockerignore` to exclude `node_modules`, `npm-debug.log`, and `.git` directories to keep your image size small.

### Step 3: Set Up Minikube

1. **Start Minikube**
   ```bash
   minikube start --driver=docker --cpus=2 --memory=4096
   minikube addons enable ingress
   minikube addons enable metrics-server
   ```

2. **Configure Docker to use Minikube's Docker daemon**
   ```bash
   eval $(minikube docker-env)
   ```

3. **Rebuild the image in Minikube's environment**
   ```bash
   docker build -t devops-express-app:v1.0 ./app
   ```

### Step 4: Create Kubernetes Manifests

Create the following Kubernetes manifest files in the `k8s/` directory:

**1. Namespace** (`k8s/namespace.yaml`)
- Create a namespace called `devops-app` for your application

**2. ConfigMap** (`k8s/configmap.yaml`)
- Store application configuration values
- Include environment-specific variables (e.g., NODE_ENV, PORT)
- Add any other configuration your app might need

**3. Deployment** (`k8s/deployment.yaml`)
Requirements:
- Use 3 replicas for high availability
- Set appropriate resource requests and limits (CPU: 100m-200m, Memory: 128Mi-256Mi)
- Configure readiness probe pointing to /ready endpoint
- Configure liveness probe pointing to /health endpoint
- Use imagePullPolicy: Never (since image is built locally in Minikube)
- Reference your ConfigMap for environment variables
- Use proper labels for organization
- Set a rolling update strategy

**4. Service** (`k8s/service.yaml`)
Requirements:
- Type: NodePort (for easy local access)
- Expose the application port (3000)
- Use selectors that match your Deployment labels
- Choose an appropriate NodePort range port (30000-32767)

**5. Apply and verify**
- Apply your manifests in the correct order (namespace → configmap → deployment → service)
- Verify all resources are created successfully
- Check that all 3 pods are running
- Ensure pods pass health checks

### Step 5: Verify Deployment

```bash
# Check pods
kubectl get pods -n devops-app

# Check services
kubectl get svc -n devops-app

# Access the application
minikube service <service-name> -n devops-app

# Or use port forwarding
kubectl port-forward -n devops-app svc/<service-name> 3000:3000
```

### System Architecture

```mermaid
graph TD
    User([User]) --> LB[Load Balancer / Ingress]
    LB --> Svc[Kubernetes Service]
    subgraph "Kubernetes Cluster"
        Svc --> Pod1[Pod Replica 1]
        Svc --> Pod2[Pod Replica 2]
        Svc --> Pod3[Pod Replica 3]
        
        Pod1 --- App1[Express App]
        Pod2 --- App2[Express App]
        Pod3 --- App3[Express App]
        
        subgraph "Monitoring"
            Prom[Prometheus] --> Pod1
            Prom --> Pod2
            Prom --> Pod3
            Graf[Grafana] --> Prom
        end
    end
```

### Step 6: Set Up CI/CD with GitHub Actions

Create `.github/workflows/ci-cd.yaml` with the following jobs:

**Required Jobs:**

**Job 1: Lint and Test**
- Trigger on push to main/develop and on pull requests
- Checkout the code
- Set up Node.js environment (version 18)
- Install dependencies
- Run linting (if you've configured eslint)
- Run unit tests
- Fail the pipeline if tests fail

**Job 2: Build Docker Image**
- Should only run if tests pass
- Build the Docker image
- Tag with commit SHA and 'latest'
- Push to a container registry (Docker Hub or GitHub Container Registry)
- Use GitHub Secrets for registry credentials

**Job 3: Deploy (Optional for Local Path)**
- For local Minikube deployment, this can be a manual trigger
- Or document the manual deployment process
- For cloud path, this will deploy to EKS

**Required GitHub Secrets:**
- `DOCKER_USERNAME` - Your Docker Hub username
- `DOCKER_PASSWORD` - Your Docker Hub password/token
- Additional secrets as needed for your setup

**Pipeline should:**
- Run automatically on code changes
- Provide clear status indicators
- Fail fast if any step encounters errors
- Be idempotent (can run multiple times safely)

### CI/CD Pipeline Flow

```mermaid
graph LR
    Push[Git Push] --> Test[Job: Lint & Test]
    Test --> Build[Job: Build & Push Image]
    Build --> Deploy[Job: Deploy to K8s]
    
    subgraph "GitHub Actions"
        Test
        Build
        Deploy
    end
    
    subgraph "Registry"
        Build --> DH[Docker Hub / ECR]
    end
    
    subgraph "Environment"
        Deploy --> K8s[Minikube / EKS]
    end
```

### Step 7: Monitoring and Observability

1. **Deploy Prometheus**
   ```bash
   kubectl create namespace monitoring
   # Use Helm or manifests to deploy Prometheus
   helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
   helm install prometheus prometheus-community/prometheus -n monitoring
   ```

2. **Deploy Grafana**
   ```bash
   helm install grafana grafana/grafana -n monitoring
   ```

3. **Configure application to expose metrics**
   - Add prometheus-client to your Express app
   - Expose /metrics endpoint

4. **Create basic dashboard**
   - HTTP request duration
   - Request count by status code
   - Pod CPU and Memory usage

5. **Access dashboards**
   ```bash
   kubectl port-forward -n monitoring svc/prometheus-server 9090:80
   kubectl port-forward -n monitoring svc/grafana 3001:80
   ```

### Step 8: Documentation

Create comprehensive documentation:
- `docs/SETUP.md` - Step-by-step setup instructions
- `docs/ARCHITECTURE.md` - Architecture diagrams and explanations
- Update `README.md` with project overview

---

## Path 2: Cloud Deployment

### Overview
Deploy the Express application to AWS EKS using Terraform for infrastructure provisioning, implementing a production-grade cloud deployment.

### Step 1: Repository Setup

Same as Path 1 - fork/clone and create development branch.

### Step 2: Dockerize the Application

Same Dockerfile requirements as Path 1, but with additional considerations for AWS:
- Images will be pushed to Amazon ECR (Elastic Container Registry)
- Use AWS-specific tags and naming conventions
- Consider multi-architecture builds if needed

**AWS ECR Setup:**
1. Create an ECR repository using AWS CLI or Console
2. Authenticate Docker to your ECR
3. Build your image
4. Tag appropriately for ECR (format: `<account-id>.dkr.ecr.<region>.amazonaws.com/<repo-name>:<tag>`)
5. Push to ECR
6. Verify image is available in ECR

**Note:** Document your ECR repository URL - you'll need it for Kubernetes deployments

### Step 3: Infrastructure as Code with Terraform

Create Terraform configuration files in the `terraform/` directory to provision your AWS infrastructure.

**Required Resources:**

**1. VPC and Networking**
Create a VPC with:
- Public and private subnets across at least 2 availability zones
- Internet Gateway for public subnets
- NAT Gateway for private subnets (consider using one per AZ for HA)
- Appropriate route tables
- Proper CIDR block allocation

**2. EKS Cluster**
Create an EKS cluster with:
- Kubernetes version 1.28 or later
- Appropriate IAM role with required policies
- Security groups allowing necessary traffic
- Cluster endpoint access configuration (public and private recommended)
- Logging enabled (API server, audit, authenticator, controller manager, scheduler)

**3. EKS Node Groups**
Create managed node groups with:
- Instance type: t3.medium (or t3.small for cost savings)
- Desired capacity: 2-4 nodes
- Min/Max capacity for autoscaling
- Appropriate disk size (20GB minimum)
- IAM role with required policies (AmazonEKSWorkerNodePolicy, AmazonEKS_CNI_Policy, AmazonEC2ContainerRegistryReadOnly)
- Use private subnets for security

**4. Supporting Resources**
- ECR repository (if not created via CLI)
- CloudWatch log groups for EKS
- Any necessary security groups with least-privilege access

**File Structure Requirements:**

**`terraform/main.tf`**
- Provider configuration (AWS)
- Backend configuration (recommend S3 for state)
- Main resource definitions

**`terraform/variables.tf`**
Define variables for:
- AWS region
- Cluster name
- Node instance type
- Node group size (min, max, desired)
- VPC CIDR blocks
- Any other configurable parameters

**`terraform/outputs.tf`**
Output important values:
- EKS cluster endpoint
- ECR repository URL
- VPC ID
- Cluster name
- Node group information
- Any other relevant information

**`terraform/terraform.tfvars`** (optional, but recommended)
- Set your variable values
- Don't commit if it contains sensitive data

**Terraform Workflow:**
1. Initialize: `terraform init`
2. Plan: `terraform plan` (review before applying!)
3. Apply: `terraform apply`
4. After successful apply, configure kubectl to use your cluster
5. Verify nodes are ready: `kubectl get nodes`

**Important:** This infrastructure will incur AWS costs. Plan accordingly and destroy when not in use.

### Step 4: Create Kubernetes Manifests

Create Kubernetes manifests similar to Path 1, but with cloud-specific configurations:

**Required Manifests:**

**1. Namespace** - Same as Path 1

**2. ConfigMap** - Same as Path 1, but consider cloud-specific variables

**3. Deployment** (`k8s/deployment.yaml`)
Cloud-specific requirements:
- Use your ECR image URL (full path including account ID and region)
- imagePullPolicy: Always (to pull latest from ECR)
- Consider adding node affinity or node selectors if needed
- Resource requests/limits appropriate for t3.medium instances
- All the same health check and replica requirements as Path 1

**4. Service** (`k8s/service.yaml`)
Two options:
- **Option A:** Type: LoadBalancer (automatically creates AWS ELB)
- **Option B:** Type: ClusterIP (use with Ingress controller)

**5. Ingress** (`k8s/ingress.yaml`) - Optional but recommended
If you choose to use an Ingress:
- Install AWS Load Balancer Controller first
- Configure ALB-specific annotations
- Set up host rules and paths
- Consider SSL/TLS configuration (optional for this project)

**Deployment Steps:**
1. Ensure kubectl is configured for your EKS cluster
2. Apply manifests in correct order
3. Verify pods are running on EKS nodes
4. Get the LoadBalancer or Ingress URL
5. Test application accessibility from internet

**Security Note:** Your application will be publicly accessible. Ensure you're comfortable with this or implement additional security measures.

### Step 5: Set Up CI/CD Pipeline

Create a comprehensive GitHub Actions workflow for AWS deployment in `.github/workflows/aws-cicd.yaml`:

**Required Jobs:**

**Job 1: Test** 
- Run linting and unit tests
- Must pass before proceeding to build

**Job 2: Build and Push to ECR**
Requirements:
- Only run after tests pass
- Authenticate to AWS using GitHub Actions
- Login to Amazon ECR
- Build Docker image
- Tag with both commit SHA and 'latest'
- Push both tags to ECR
- Output the image URI for the deploy job

**Job 3: Deploy to EKS**
Requirements:
- Only run after successful build
- Configure AWS credentials
- Update kubeconfig for your EKS cluster
- Update the deployment with new image (use `kubectl set image` or `kubectl apply`)
- Wait for rollout to complete
- Verify deployment was successful

**Required GitHub Secrets:**
Set these in your repository settings:
- `AWS_ACCESS_KEY_ID` - IAM user access key
- `AWS_SECRET_ACCESS_KEY` - IAM user secret key
- AWS region (can be in workflow or as secret)
- ECR repository name
- EKS cluster name

**IAM Permissions Required:**
Your AWS credentials need permissions for:
- ECR (push images)
- EKS (describe cluster, update kubeconfig)
- Consider creating a dedicated IAM user for CI/CD

**Pipeline Features:**
- Should trigger on push to main branch
- Clear job dependencies (test → build → deploy)
- Proper error handling
- Status reporting
- Rollback capability on failure (bonus)

### Step 6: Monitoring and Observability

1. **CloudWatch Container Insights**
   - Enable Container Insights on EKS cluster
   - View cluster and pod metrics in CloudWatch

2. **Deploy Prometheus and Grafana** (same as Path 1)
   - Can use AWS Managed Prometheus (optional)
   - Use persistent volumes backed by EBS

3. **Application Logs**
   - Configure CloudWatch Logs
   - Use Fluent Bit or Fluentd for log aggregation

4. **Set up alarms**
   - CPU/Memory thresholds
   - Pod restart count
   - HTTP error rates

### Step 7: Cost Optimization (Important!)

1. **Use Spot Instances** for non-critical workloads
2. **Set resource limits** on all pods
3. **Implement autoscaling**
   - Cluster Autoscaler
   - Horizontal Pod Autoscaler
4. **Schedule cluster downtime** if not in production use
5. **Clean up resources** when done:
   ```bash
   kubectl delete -f k8s/
   terraform destroy
   ```

### Step 8: Documentation

Same as Path 1, plus:
- AWS architecture diagram
- Cost estimation breakdown
- Terraform setup instructions
- Cleanup procedures

---

## Bonus Challenges

Earn extra points by implementing:

### Level 1 (Easy)
- [ ] Implement health check endpoints (readiness/liveness)
- [ ] Add environment-specific ConfigMaps
- [ ] Create a custom Grafana dashboard
- [ ] Add unit tests with >50% coverage
- [ ] Implement semantic versioning for Docker images

### Level 2 (Medium)
- [ ] Set up Horizontal Pod Autoscaler (HPA)
- [ ] Implement blue-green or canary deployment strategy
- [ ] Add secrets management (Sealed Secrets or AWS Secrets Manager)
- [ ] Create custom Prometheus metrics
- [ ] Implement rate limiting on the API
- [ ] Add integration tests in CI pipeline

### Level 3 (Advanced)
- [ ] Multi-environment setup (dev, staging, prod)
- [ ] Implement service mesh (Istio or Linkerd)
- [ ] Set up distributed tracing (Jaeger or AWS X-Ray)
- [ ] Implement GitOps with ArgoCD or Flux
- [ ] Add security scanning (Trivy, Snyk)
- [ ] Implement infrastructure drift detection
- [ ] Create disaster recovery procedures

---

## Deliverables

### Required Deliverables

1. **GitHub Repository** containing:
   - Complete source code
   - Dockerfile with multi-stage build
   - Kubernetes manifests
   - Terraform code (Path 2)
   - CI/CD pipeline configuration
   - Comprehensive README.md

2. **Documentation** including:
   - Architecture diagram (use draw.io, Lucidchart, or similar)
   - Setup and deployment instructions
   - API documentation
   - Troubleshooting guide
   - Screenshots of:
     - Running application
     - Kubernetes dashboard/pods
     - CI/CD pipeline execution
     - Grafana dashboards

3. **Working Application**
   - Accessible via URL (Minikube IP or AWS LoadBalancer)
   - All endpoints functional
   - Proper error handling

4. **Monitoring Setup**
   - Prometheus collecting metrics
   - Grafana dashboard with at least 4 panels
   - Screenshots of dashboards

5. **Video Walkthrough** (5-10 minutes)
   - Demo of the running application
   - Explanation of architecture
   - CI/CD pipeline demonstration
   - Monitoring and logging showcase

### Submission Format

Create a submission document with:
- Repository URL (ensure public or instructor has access)
- Application access URL
- Video walkthrough link (YouTube/Loom)
- Brief project summary (250 words)
- Challenges faced and solutions
- What you learned

---

## Evaluation Criteria

### Technical Implementation (60 points)

| Component | Points | Criteria |
|-----------|--------|----------|
| **Docker** | 10 | Multi-stage build, optimized image size, proper layering |
| **Kubernetes** | 15 | Proper manifests, resource limits, health checks, replicas |
| **Terraform** (Path 2) | 10 | Valid IaC, modular design, proper state management |
| **CI/CD** | 15 | Working pipeline, automated tests, deployment automation |
| **Monitoring** | 10 | Prometheus + Grafana setup, custom metrics, dashboards |

### Documentation (20 points)

| Component | Points | Criteria |
|-----------|--------|----------|
| **README** | 5 | Clear overview, setup instructions, architecture |
| **Code Comments** | 5 | Well-documented code and configurations |
| **Architecture Diagram** | 5 | Clear, accurate, professional |
| **API Documentation** | 5 | Complete endpoint documentation |

### Best Practices (15 points)

- Security best practices (secrets management, least privilege)
- Code quality and organization
- Git workflow (meaningful commits, branching strategy)
- Resource optimization
- Error handling and logging

### Presentation (5 points)

- Clear video demonstration
- Professional delivery
- Completeness of walkthrough

### Bonus Points (up to 10 extra points)

- Implemented bonus challenges
- Innovation and creativity
- Going above and beyond requirements

**Total: 100 points (+10 bonus)**

---

## Troubleshooting

### Common Issues

#### Docker
**Problem:** Image too large
- **Solution:** Use Alpine base image, multi-stage builds, .dockerignore file

**Problem:** Build fails
- **Solution:** Check Node version compatibility, verify package.json

#### Minikube
**Problem:** Pods in ImagePullBackOff
- **Solution:** Use `eval $(minikube docker-env)` and rebuild image locally

**Problem:** Service not accessible
- **Solution:** Use `minikube service <name>` or `kubectl port-forward`

**Problem:** Out of resources
- **Solution:** Increase Minikube resources: `minikube start --cpus=4 --memory=8192`

#### AWS/EKS
**Problem:** Terraform apply fails
- **Solution:** Check AWS credentials, verify IAM permissions, check service quotas

**Problem:** Cannot connect to EKS cluster
- **Solution:** Run `aws eks update-kubeconfig`, verify AWS CLI configuration

**Problem:** Pods in Pending state
- **Solution:** Check node groups are running, verify resource requests

**Problem:** High AWS costs
- **Solution:** Stop/delete EKS cluster when not in use, use t3.small/medium instances

#### CI/CD
**Problem:** GitHub Actions fails
- **Solution:** Verify secrets are set correctly in repository settings

**Problem:** Deployment times out
- **Solution:** Increase timeout values, check cluster health

#### Kubernetes
**Problem:** Pods crashing
- **Solution:** Check logs with `kubectl logs <pod>`, verify ConfigMap/Secrets

**Problem:** Cannot access service
- **Solution:** Verify Service selector matches Deployment labels

### Getting Help

1. **Check logs:**
   ```bash
   kubectl logs <pod-name> -n devops-app
   kubectl describe pod <pod-name> -n devops-app
   ```

2. **Review documentation:**
   - Official Kubernetes docs
   - AWS EKS documentation
   - Terraform documentation

3. **Community resources:**
   - Stack Overflow
   - Kubernetes Slack
   - AWS Forums

4. **Instructor support:**
   - Office hours
   - Discussion forum
   - Email with specific error messages

---

## Timeline Recommendation

| Week | Tasks |
|------|-------|
| **Week 1** | Repository setup, Dockerize application, local testing |
| **Week 2** | Kubernetes manifests, deployment (Minikube or EKS setup) |
| **Week 3** | CI/CD pipeline, testing automation |
| **Week 4** | Monitoring setup, documentation, video creation |

---

## Resources

### Official Documentation
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Docker Documentation](https://docs.docker.com/)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [AWS EKS Documentation](https://docs.aws.amazon.com/eks/)

### Tutorials
- [Kubernetes By Example](https://kubernetesbyexample.com/)
- [Terraform AWS Examples](https://github.com/hashicorp/terraform-provider-aws/tree/main/examples)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

### Tools
- [kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/)
- [Lens - Kubernetes IDE](https://k8slens.dev/)
- [k9s - Terminal UI for Kubernetes](https://k9scli.io/)

---

## Final Notes

- **Start early** - Infrastructure provisioning and troubleshooting take time
- **Test incrementally** - Don't wait until the end to test everything
- **Document as you go** - It's easier than trying to remember everything later
- **Ask for help** - Don't struggle alone; use available resources
- **Have fun** - This is a chance to build something real and valuable

**Remember:** The goal is learning, not perfection. Mistakes are opportunities to understand the systems better!

Good luck with your final project! 🚀
