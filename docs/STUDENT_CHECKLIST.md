# DevOps Workshop Final Project - Student Checklist

Use this checklist to track your progress through the final project. Check off items as you complete them.

> [!TIP]
> Keep this checklist updated throughout the project. It will help you stay organized and ensure you don't miss any critical steps for your submission!

## Path Selection
- [ ] Decided on Path 1 (Local with Minikube) or Path 2 (Cloud with AWS EKS)
- [ ] Reviewed all requirements for chosen path
- [ ] Set up development environment

---

## Phase 1: Repository and Initial Setup (Week 1)

### Git and Version Control
- [ ] Created GitHub repository for the project
- [ ] Cloned starter application code
- [ ] Created development branch
- [ ] Made initial commit
- [ ] Set up proper .gitignore file

### Local Testing
- [ ] Installed Node.js dependencies (`npm install`)
- [ ] Tested application locally (`npm start`)
- [ ] Verified all endpoints work:
  - [ ] GET / (root)
  - [ ] GET /health
  - [ ] GET /ready
  - [ ] GET /api/info
  - [ ] GET /api/metrics
  - [ ] GET /api/status
  - [ ] POST /api/echo

---

## Phase 2: Containerization (Week 1)

### Docker
- [ ] Created Dockerfile with multi-stage build
- [ ] Created .dockerignore file
- [ ] Built Docker image successfully
- [ ] Tagged image appropriately
- [ ] Tested container locally (docker run)
- [ ] Verified application accessible at http://localhost:3000
- [ ] Checked image size (target: < 200MB)
- [ ] Image runs as non-root user
- [ ] Documented Docker build and run commands

### For Path 2 Only - ECR
- [ ] Created ECR repository in AWS
- [ ] Authenticated Docker to ECR
- [ ] Tagged image for ECR
- [ ] Pushed image to ECR successfully
- [ ] Verified image in AWS Console

---

## Phase 3: Kubernetes Setup (Week 2)

### Path 1: Minikube Setup
- [ ] Started Minikube cluster
- [ ] Enabled ingress addon
- [ ] Enabled metrics-server addon
- [ ] Configured Docker to use Minikube daemon
- [ ] Rebuilt image in Minikube environment

### Path 2: AWS Infrastructure with Terraform
- [ ] Created terraform/ directory structure
- [ ] Created main.tf with provider configuration
- [ ] Created variables.tf with all required variables
- [ ] Created outputs.tf for important values
- [ ] Defined VPC and networking resources
- [ ] Defined EKS cluster configuration
- [ ] Defined EKS node group configuration
- [ ] Defined supporting resources (ECR, CloudWatch, etc.)
- [ ] Ran `terraform init` successfully
- [ ] Ran `terraform plan` and reviewed
- [ ] Ran `terraform apply` successfully
- [ ] Verified EKS cluster in AWS Console
- [ ] Configured kubectl with EKS cluster
- [ ] Verified nodes are ready (`kubectl get nodes`)

### Kubernetes Manifests
- [ ] Created k8s/ directory
- [ ] Created namespace.yaml
- [ ] Created configmap.yaml with environment variables
- [ ] Created deployment.yaml with:
  - [ ] 3 replicas configured
  - [ ] Resource requests and limits set
  - [ ] Liveness probe configured
  - [ ] Readiness probe configured
  - [ ] ConfigMap referenced
  - [ ] Correct image specified
  - [ ] ImagePullPolicy set correctly
- [ ] Created service.yaml with:
  - [ ] Correct service type (NodePort for Path 1, LoadBalancer for Path 2)
  - [ ] Proper selectors
  - [ ] Port configuration
- [ ] (Optional) Created ingress.yaml

### Deployment and Verification
- [ ] Applied namespace manifest
- [ ] Applied configmap manifest
- [ ] Applied deployment manifest
- [ ] Applied service manifest
- [ ] All pods are running (`kubectl get pods -n devops-app`)
- [ ] All 3 replicas are ready
- [ ] Pods pass health checks
- [ ] Service is accessible
- [ ] **Path 1:** Accessed via minikube service or port-forward
- [ ] **Path 2:** Got LoadBalancer URL and accessed application
- [ ] Tested all application endpoints through Kubernetes

---

> [!IMPORTANT]
> **Academic Integrity:**
> All work must be your own. Plagiarism will result in an automatic 0 for the project and may lead to further disciplinary action.

## Phase 4: CI/CD Pipeline (Week 3)

### GitHub Actions Setup
- [ ] Created .github/workflows/ directory
- [ ] Created CI/CD workflow file
- [ ] Configured workflow triggers (push, pull_request)
- [ ] Added GitHub repository secrets:
  - [ ] Docker registry credentials (Path 1) OR
  - [ ] AWS_ACCESS_KEY_ID (Path 2)
  - [ ] AWS_SECRET_ACCESS_KEY (Path 2)

### Pipeline Jobs
- [ ] **Test Job**: 
  - [ ] Checkout code
  - [ ] Setup Node.js
  - [ ] Install dependencies
  - [ ] Run tests
  - [ ] Run linting (if configured)
- [ ] **Build Job**:
  - [ ] Depends on test job
  - [ ] Builds Docker image
  - [ ] Tags with commit SHA
  - [ ] Pushes to registry (Docker Hub or ECR)
- [ ] **Deploy Job** (Path 2):
  - [ ] Depends on build job
  - [ ] Configures AWS credentials
  - [ ] Updates kubeconfig
  - [ ] Deploys to EKS
  - [ ] Verifies deployment

### Pipeline Testing
- [ ] Made a test commit to trigger pipeline
- [ ] Verified test job passes
- [ ] Verified build job completes
- [ ] Verified image pushed to registry
- [ ] Verified deploy job succeeds (Path 2)
- [ ] Confirmed application updated in Kubernetes
- [ ] Fixed any pipeline errors
- [ ] Pipeline runs successfully end-to-end

---

## Phase 5: Monitoring and Observability (Week 3-4)

### Prometheus
- [ ] Created monitoring namespace
- [ ] Deployed Prometheus (via Helm or manifests)
- [ ] Configured Prometheus to scrape pods
- [ ] Verified Prometheus UI accessible
- [ ] Checked that metrics are being collected

### Grafana
- [ ] Deployed Grafana
- [ ] Accessed Grafana UI
- [ ] Added Prometheus as data source
- [ ] Created dashboard with panels for:
  - [ ] CPU usage
  - [ ] Memory usage
  - [ ] Request count/rate
  - [ ] Response times (if implemented)
- [ ] Saved dashboard configuration
- [ ] Exported dashboard JSON

### Application Metrics (Optional Bonus)
- [ ] Added prometheus-client to application
- [ ] Exposed /metrics endpoint
- [ ] Created custom metrics
- [ ] Verified custom metrics in Prometheus

### Logging (Optional)
- [ ] Configured application logging
- [ ] Set up log aggregation (Fluent Bit/CloudWatch)
- [ ] Can view logs from Kubernetes/CloudWatch

---

## Phase 6: Documentation (Week 4)

### Architecture Documentation
- [ ] Created docs/ directory
- [ ] Created architecture diagram showing:
  - [ ] Application components
  - [ ] Kubernetes resources
  - [ ] Network flow
  - [ ] Monitoring components
- [ ] Saved diagram in repository

### Setup Documentation
- [ ] Created docs/SETUP.md with:
  - [ ] Prerequisites
  - [ ] Step-by-step setup instructions
  - [ ] Configuration details
  - [ ] Troubleshooting section

### README
- [ ] Updated main README.md with:
  - [ ] Project overview
  - [ ] Technology stack
  - [ ] Architecture summary
  - [ ] Quick start guide
  - [ ] Link to detailed documentation
  - [ ] Screenshots of running application
  - [ ] CI/CD pipeline badge (optional)

### Screenshots
- [ ] Application running (homepage)
- [ ] Kubernetes pods output
- [ ] Service/LoadBalancer info
- [ ] CI/CD pipeline success
- [ ] Grafana dashboard
- [ ] Prometheus metrics

### Code Documentation
- [ ] Added comments to Dockerfile
- [ ] Added comments to Kubernetes manifests
- [ ] Added comments to Terraform code (Path 2)
- [ ] Added comments to CI/CD workflow

---

## Phase 7: Video Walkthrough (Week 4)

### Video Recording
- [ ] Prepared script/outline for video
- [ ] Recorded 5-10 minute walkthrough covering:
  - [ ] Project overview
  - [ ] Architecture explanation
  - [ ] Code walkthrough (Dockerfile, manifests)
  - [ ] Live demo of application
  - [ ] CI/CD pipeline demonstration
  - [ ] Monitoring and metrics showcase
  - [ ] Challenges faced and solutions
- [ ] Uploaded to YouTube/Loom
- [ ] Added video link to README

---

## Phase 8: Final Checks and Submission

### Quality Checks
- [ ] All code is committed and pushed to GitHub
- [ ] Repository is well-organized
- [ ] No sensitive information in repository (API keys, passwords)
- [ ] All documentation is complete
- [ ] Application is running and accessible
- [ ] CI/CD pipeline is working
- [ ] Monitoring is operational

### Testing
- [ ] Fresh clone of repository
- [ ] Followed own setup documentation
- [ ] Verified everything works as documented
- [ ] Fixed any issues found

### Cleanup (Path 2 Only)
- [ ] Documented cleanup procedure
- [ ] Know how to destroy Terraform resources
- [ ] Aware of cost implications if left running

### Submission
- [ ] Created submission document with:
  - [ ] Repository URL
  - [ ] Application URL
  - [ ] Video walkthrough link
  - [ ] Project summary (250 words)
  - [ ] Challenges and solutions
  - [ ] Key learnings
- [ ] Submitted before deadline

---

## Bonus Challenges Completed

### Level 1 (Easy)
- [ ] Implemented comprehensive health check endpoints
- [ ] Multiple environment-specific ConfigMaps
- [ ] Custom Grafana dashboard (4+ panels)
- [ ] Unit tests with >50% coverage
- [ ] Semantic versioning for images

### Level 2 (Medium)
- [ ] Horizontal Pod Autoscaler configured
- [ ] Blue-green or canary deployment
- [ ] Secrets management (Sealed Secrets/AWS Secrets Manager)
- [ ] Custom Prometheus metrics in application
- [ ] API rate limiting
- [ ] Integration tests in pipeline

### Level 3 (Advanced)
- [ ] Multi-environment setup (dev/staging/prod)
- [ ] Service mesh (Istio/Linkerd)
- [ ] Distributed tracing (Jaeger/X-Ray)
- [ ] GitOps with ArgoCD/Flux
- [ ] Security scanning (Trivy/Snyk)
- [ ] Infrastructure drift detection
- [ ] Disaster recovery procedures

---

## Notes and Reflections

### Challenges Faced
```
[Document any challenges you encountered and how you solved them]
```

### Things Learned
```
[Document key learnings and insights from the project]
```

### Future Improvements
```
[Ideas for how you could improve or extend this project]
```

---

## Timeline Tracking

| Phase | Planned Completion | Actual Completion | Status |
|-------|-------------------|-------------------|--------|
| Repository Setup | Week 1 | | |
| Containerization | Week 1 | | |
| Kubernetes Setup | Week 2 | | |
| CI/CD Pipeline | Week 3 | | |
| Monitoring | Week 3-4 | | |
| Documentation | Week 4 | | |
| Video Walkthrough | Week 4 | | |
| Submission | Week 4 | | |

---

**Remember:** This is a learning project. Focus on understanding each component rather than just checking boxes. Don't hesitate to ask for help when stuck!

**Good luck!** 🚀
