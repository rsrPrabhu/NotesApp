variable "subscription_id" {
  description = "Azure subscription ID used for the Notes infrastructure."
  type        = string
}

variable "github_repository" {
  description = "GitHub repository allowed to authenticate through the GitHub Actions OIDC federation."
  type        = string
  default     = "rsrPrabhu/NotesApp"
}

variable "project_name" {
  description = "Short lowercase name used to identify project resources."
  type        = string
  default     = "notes"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
}

variable "azure_region" {
  description = "Azure region in which to create resources."
  type        = string
  default     = "canadacentral"
}

variable "tags" {
  description = "Tags applied to all supported Azure resources."
  type        = map(string)
  default = {
    application = "notes-app"
    managed_by  = "terraform"
  }
}

variable "vnet_address_space" {
  description = "CIDR ranges assigned to the virtual network."
  type        = list(string)
  default     = ["10.20.0.0/16"]
}

variable "aks_subnet_address_prefixes" {
  description = "CIDR ranges for AKS worker nodes and pod networking."
  type        = list(string)
  default     = ["10.20.1.0/24"]
}

variable "private_endpoint_subnet_address_prefixes" {
  description = "CIDR ranges reserved for private endpoints."
  type        = list(string)
  default     = ["10.20.2.0/24"]
}

variable "aks_node_count" {
  description = "Initial number of AKS system nodes for the development cluster."
  type        = number
  default     = 1
}

variable "aks_vm_size" {
  description = "Azure VM size used by the AKS system node pool."
  type        = string
  default     = "Standard_D2as_v7"
}
