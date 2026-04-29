export default [
  {
    "id": "03.01.01",
    "familyCode": "01",
    "title": "Account Management",
    "requirement": "[a] Define the types of system accounts allowed and prohibited.\n[02] Group and role membership, and\n[b] Create, enable, modify, disable, and remove system accounts in accordance with policy, procedures, prerequisites, and criteria.\n[c] Specify:\n[01] Authorized users of the system,\n[03] The accounts are no longer associated with a user or individual,\n[02] The accounts have been inactive for [Assignment: organization-defined time period],\n[f] Disable system accounts when:\n[01] The accounts have expired,\n[e] Monitor the use of system accounts.\n[02] Intended system usage.\n[d] Authorize access to the system based on:\n[01] A valid access authorization and\n[03] Access authorizations (i.e., privileges) for each account.\n[g] Notify account managers and designated personnel or roles within:\n[01] [Assignment: organization-defined time period] when accounts are no longer required.\n[h] Require that users log out of the system after [Assignment: organization-defined time period] of expected inactivity or when [Assignment: organization-defined circumstances].\n[03] [Assignment: organization-defined time period] when system usage or the need-to-know changes for an individual.\n[02] [Assignment: organization-defined time period] when users are terminated or transferred.\n[05] Significant risks associated with individuals are discovered.\n[04] The accounts are in violation of organizational policy, or",
    "discussion": ""
  },
  {
    "id": "03.01.02",
    "familyCode": "01",
    "title": "Access Enforcement",
    "requirement": "Enforce approved authorizations for logical access to CUI and system resources in accordance with applicable access control policies.",
    "discussion": ""
  },
  {
    "id": "03.01.03",
    "familyCode": "01",
    "title": "Information Flow Enforcement",
    "requirement": "Enforce approved authorizations for controlling the flow of CUI within the system and between connected systems.",
    "discussion": ""
  },
  {
    "id": "03.01.04",
    "familyCode": "01",
    "title": "Separation of Duties",
    "requirement": "[a] Identify the duties of individuals requiring separation.\n[b ] Define system access authorizations to support separation of duties.",
    "discussion": ""
  },
  {
    "id": "03.01.05",
    "familyCode": "01",
    "title": "Least Privilege",
    "requirement": "[d] Reassign or remove privileges, as necessary.\n[c] Review the privileges assigned to roles or classes of users [Assignment: organization-defined frequency] to validate the need for such privileges.\n[b] Authorize access to [Assignment: organization-defined security functions] and [Assignment: organization-defined security-relevant information].\n[a] Allow only authorized system access for users (or processes acting on behalf of users) that is necessary to accomplish assigned organizational tasks.",
    "discussion": ""
  },
  {
    "id": "03.01.06",
    "familyCode": "01",
    "title": "Least Privilege – Privileged Accounts",
    "requirement": "[b] Require that users (or roles) with privileged accounts use non-privileged accounts when accessing non-security functions or non-security information.\n[a] Restrict privileged accounts on the system to [Assignment: organization-defined personnel or roles]..",
    "discussion": ""
  },
  {
    "id": "03.01.07",
    "familyCode": "01",
    "title": "Least Privilege – Privileged Functions",
    "requirement": "[b] Log the execution of privileged functions.\n[a] Prevent non-privileged users from executing privileged functions.",
    "discussion": ""
  },
  {
    "id": "03.01.08",
    "familyCode": "01",
    "title": "Unsuccessful Logon Attempts",
    "requirement": "[a] Enforce a limit of [Assignment: organization-defined number] consecutive invalid logon attempts by a user during a [Assignment: organization-defined time period].\n[b] Automatically [Selection (one or more): lock the account or node for an [Assignment: organization-defined time period]; lock the account or node until released by an administrator; delay next logon prompt; notify system administrator; take other action] when the maximum number of unsuccessful attempts is exceeded.",
    "discussion": ""
  },
  {
    "id": "03.01.09",
    "familyCode": "01",
    "title": "System Use Notification",
    "requirement": "Display a system use notification message with privacy and security notices consistent with applicable CUI rules before granting access to the system.",
    "discussion": ""
  },
  {
    "id": "03.01.10",
    "familyCode": "01",
    "title": "Device Lock",
    "requirement": "[c] Conceal, via the device lock, information previously visible on the display with a publicly viewable image.\n[a] Prevent access to the system by [Selection (one or more): initiating a device lock after [Assignment: organization-defined time period] of inactivity; requiring the user to initiate a device lock before leaving the system unattended].\n[b] Retain the device lock until the user reestablishes access using established identification and authentication procedures.",
    "discussion": ""
  },
  {
    "id": "03.01.11",
    "familyCode": "01",
    "title": "Session Termination",
    "requirement": "Terminate a user session automatically after [Assignment: organization-defined conditions or trigger events requiring session disconnect].",
    "discussion": ""
  },
  {
    "id": "03.01.12",
    "familyCode": "01",
    "title": "Remote Access",
    "requirement": "[a] Establish usage restrictions, configuration requirements, and connection requirements for each type of allowable remote system access.\n[b] Authorize each type of remote system access prior to establishing such connections.\n[d] Authorize the remote execution of privileged commands and remote access to security-relevant information.\n[c] Route remote access to the system through authorized and managed access control points.",
    "discussion": ""
  },
  {
    "id": "03.01.16",
    "familyCode": "01",
    "title": "Wireless Access",
    "requirement": "[a] Establish usage restrictions, configuration requirements, and connection requirements for each type of wireless access to the system.\n[d] Protect wireless access to the system using authentication and encryption.\n[c] Disable, when not intended for use, wireless networking capabilities prior to issuance and deployment.\n[b] Authorize each type of wireless access to the system prior to establishing such connections.",
    "discussion": ""
  },
  {
    "id": "03.01.18",
    "familyCode": "01",
    "title": "Access Control for Mobile Devices",
    "requirement": "[a] Establish usage restrictions, configuration requirements, and connection requirements for mobile devices.\n[c] Implement full-device or container-based encryption to protect the confidentiality of CUI on mobile devices.\n[b] Authorize the connection of mobile devices to the system.",
    "discussion": ""
  },
  {
    "id": "03.01.20",
    "familyCode": "01",
    "title": "Use of External Systems",
    "requirement": "[a] Prohibit the use of external systems unless the systems are specifically authorized.\n[d] Restrict the use of organization-controlled portable storage devices by authorized individuals on external systems.\n[c] Permit authorized individuals to use external systems to access the organizational system or to process, store, or transmit CUI only after:\n[01] Verifying that the security requirements on the external systems as specified in the organization’s system security plans have been satisfied and\n[02] Retaining approved system connection or processing agreements with the organizational entities hosting the external systems.\n[b] Establish the following security requirements to be satisfied on external systems prior to allowing use of or access to those systems by authorized individuals: [Assignment: organization-defined security requirements].",
    "discussion": ""
  },
  {
    "id": "03.01.22",
    "familyCode": "01",
    "title": "Publicly Accessible Content",
    "requirement": "[a] Train authorized individuals to ensure that publicly accessible information does not contain CUI.\n[b] Review the content on publicly accessible systems for CUI and remove such information, if discovered.",
    "discussion": ""
  },
  {
    "id": "03.02.01",
    "familyCode": "02",
    "title": "Literacy Training and Awareness",
    "requirement": "[a] Provide security literacy training to system users:\n[01] As part of initial training for new users and [Assignment: organization-defined frequency] thereafter,\n[03] On recognizing and reporting indicators of insider threat, social engineering, and social mining.\n[02] When required by system changes or following [Assignment: organization-defined events], and\n[b] Update security literacy training content [Assignment: organization-defined frequency] and following [Assignment: organization-defined events].",
    "discussion": ""
  },
  {
    "id": "03.02.02",
    "familyCode": "02",
    "title": "Role-Based Training",
    "requirement": "[a] Provide role-based security training to organizational personnel:\n[01] Before authorizing access to the system or CUI, before performing assigned duties, and [Assignment: organization-defined frequency] thereafter\n[b] Update role-based training content [Assignment: organization-defined frequency] and following [Assignment: organization-defined events].\n[02] When required by system changes or following [Assignment: organization-defined events].",
    "discussion": ""
  },
  {
    "id": "03.03.01",
    "familyCode": "03",
    "title": "Event Logging",
    "requirement": "[a] Specify the following event types selected for logging within the system: [Assignment: organization-defined event types].\n[b] Review and update the event types selected for logging [Assignment: organization-defined frequency].",
    "discussion": ""
  },
  {
    "id": "03.03.02",
    "familyCode": "03",
    "title": "Audit Record Content",
    "requirement": "[a] Include the following content in audit records:\n[01] What type of event occurred\n[03] Where the event occurred\n[02] When the event occurred\n[b] Provide additional information for audit records as needed.\n[06] Identity of the individuals, subjects, objects, or entities associated with the event\n[05] Outcome of the event\n[04] Source of the event",
    "discussion": ""
  },
  {
    "id": "03.03.03",
    "familyCode": "03",
    "title": "Audit Record Generation",
    "requirement": "[a] Generate audit records for the selected event types and audit record content specified in 03.03.01 and 03.03.02.\n[b] Retain audit records for a time period consistent with the records retention policy.",
    "discussion": ""
  },
  {
    "id": "03.03.04",
    "familyCode": "03",
    "title": "Response to Audit Logging Process Failures",
    "requirement": "[a] Alert organizational personnel or roles within [Assignment: organization-defined time period] in the event of an audit logging process failure.\n[b] Take the following additional actions: [Assignment: organization-defined additional actions].",
    "discussion": ""
  },
  {
    "id": "03.03.05",
    "familyCode": "03",
    "title": "Audit Record Review, Analysis, and Reporting",
    "requirement": "[a] Review and analyze system audit records [Assignment: organization-defined frequency] for indications and the potential impact of inappropriate or unusual activity.\n[c] Analyze and correlate audit records across different repositories to gain organization-wide situational awareness.\n[b] Report findings to organizational personnel or roles.",
    "discussion": ""
  },
  {
    "id": "03.03.06",
    "familyCode": "03",
    "title": "Audit Record Reduction and Report Generation",
    "requirement": "[b] Preserve the original content and time ordering of audit records.\n[a] Implement an audit record reduction and report generation capability that supports audit record review, analysis, reporting requirements, and after-the-fact investigations of incidents.",
    "discussion": ""
  },
  {
    "id": "03.03.07",
    "familyCode": "03",
    "title": "Time Stamps",
    "requirement": "[a] Use internal system clocks to generate time stamps for audit records.\n[b] Record time stamps for audit records that meet [Assignment: organization-defined granularity of time measurement] and that use Coordinated Universal Time (UTC), have a fixed local time offset from UTC, or include the local time offset as part of the time stamp.",
    "discussion": ""
  },
  {
    "id": "03.03.08",
    "familyCode": "03",
    "title": "Protection of Audit Information",
    "requirement": "[b] Authorize access to management of audit logging functionality to only a subset of privileged users or roles.\n[a] Protect audit information and audit logging tools from unauthorized access, modification, and deletion.",
    "discussion": ""
  },
  {
    "id": "03.04.01",
    "familyCode": "04",
    "title": "Baseline Configuration",
    "requirement": "[a] Develop and maintain under configuration control, a current baseline configuration of the system.\n[b] Review and update the baseline configuration of the system [Assignment: organization-defined frequency] and when system components are installed or modified.",
    "discussion": ""
  },
  {
    "id": "03.04.02",
    "familyCode": "04",
    "title": "Configuration Settings",
    "requirement": "[b] Identify, document, and approve any deviations from established configuration settings.\n[a] Establish, document, and implement the following configuration settings for the system that reflect the most restrictive mode consistent with operational requirements: [Assignment: organization-defined configuration settings].",
    "discussion": ""
  },
  {
    "id": "03.04.03",
    "familyCode": "04",
    "title": "Configuration Change Control",
    "requirement": "[d] Monitor and review activities associated with configuration-controlled changes to the system.\n[a] Define the types of changes to the system that are configuration-controlled.\n[c] Implement and document approved configuration-controlled changes to the system.\n[b] Review proposed configuration-controlled changes to the system, and approve or disapprove such changes with explicit consideration for security impacts.",
    "discussion": ""
  },
  {
    "id": "03.04.04",
    "familyCode": "04",
    "title": "Impact Analyses",
    "requirement": "[b] Verify that the security requirements for the system continue to be satisfied after the system changes have been implemented.\n[a] Analyze changes to the system to determine potential security impacts prior to change implementation.",
    "discussion": ""
  },
  {
    "id": "03.04.05",
    "familyCode": "04",
    "title": "Access Restrictions for Change",
    "requirement": "Define, document, approve, and enforce physical and logical access restrictions associated with changes to the system.",
    "discussion": ""
  },
  {
    "id": "03.04.06",
    "familyCode": "04",
    "title": "Least Functionality",
    "requirement": "[d] Disable or remove functions, ports, protocols, connections, and services that are unnecessary or nonsecure.\n[c] Review the system [Assignment: organization-defined frequency] to identify unnecessary or nonsecure functions, ports, protocols, connections, and services.\n[a] Configure the system to provide only mission-essential capabilities.\n[b] Prohibit or restrict use of the following functions, ports, protocols, connections, and services: [Assignment: organization-defined functions, ports, protocols, connections, and services].",
    "discussion": ""
  },
  {
    "id": "03.04.08",
    "familyCode": "04",
    "title": "Authorized Software – Allow by Exception",
    "requirement": "[a] Identify software programs authorized to execute on the system.\n[c] Review and update the list of authorized software programs [Assignment: organization-defined frequency].\n[b] Implement a deny-all, allow-by-exception policy for the execution of authorized software programs on the system.",
    "discussion": ""
  },
  {
    "id": "03.04.10",
    "familyCode": "04",
    "title": "System Component Inventory",
    "requirement": "[a] Develop and document an inventory of system components.\n[b] Review and update the system component inventory [Assignment: organization-defined frequency].\n[c] Update the system component inventory as part of installations, removals, and system updates.",
    "discussion": ""
  },
  {
    "id": "03.04.11",
    "familyCode": "04",
    "title": "Information Location",
    "requirement": "[a] Identify and document the location of CUI and the system components on which the information is processed and stored.\n[b] Document changes to the system or system component location where CUI is processed and stored.",
    "discussion": ""
  },
  {
    "id": "03.04.12",
    "familyCode": "04",
    "title": "System and Component Configuration for High-Risk Areas",
    "requirement": "[a] Issue systems or system components with the following configurations to individuals traveling to high-risk locations: [Assignment: organization-defined system configurations].\n[b] Apply the following security requirements to the systems or components when the individuals return from travel: [Assignment: organization-defined security requirements].",
    "discussion": ""
  },
  {
    "id": "03.05.01",
    "familyCode": "05",
    "title": "User Identification and Authentication",
    "requirement": "[a] Uniquely identify and authenticate system users, and associate that unique identification with processes acting on behalf of those users.\n[b] Re-authenticate users when [Assignment: organization-defined circumstances or situations requiring re-authentication].",
    "discussion": ""
  },
  {
    "id": "03.05.02",
    "familyCode": "05",
    "title": "Device Identification and Authentication",
    "requirement": "Uniquely identify and authenticate [Assignment: organization-defined devices or types of devices] before establishing a system connection.",
    "discussion": ""
  },
  {
    "id": "03.05.03",
    "familyCode": "05",
    "title": "Multi-Factor Authentication",
    "requirement": "Implement multi-factor authentication for access to privileged and non-privileged accounts.",
    "discussion": ""
  },
  {
    "id": "03.05.04",
    "familyCode": "05",
    "title": "Replay-Resistant Authentication",
    "requirement": "Implement replay-resistant authentication mechanisms for access to privileged and non-privileged accounts.",
    "discussion": ""
  },
  {
    "id": "03.05.05",
    "familyCode": "05",
    "title": "Identifier Management",
    "requirement": "[a] Receive authorization from organizational personnel or roles to assign an individual, group, role, service, or device identifier.\n[c] Prevent the reuse of identifiers for [Assignment: organization-defined time period].\n[b] Select and assign an identifier that identifies an individual, group, role, service, or device.\n[d] Manage individual identifiers by uniquely identifying each individual as [Assignment: organization-defined characteristic identifying individual status].",
    "discussion": ""
  },
  {
    "id": "03.05.07",
    "familyCode": "05",
    "title": "Password Management",
    "requirement": "[f] Enforce the following composition and complexity rules for passwords: [Assignment: organization-defined composition and complexity rules].\n[e] Select a new password upon first use after account recovery.\n[a] Maintain a list of commonly-used, expected, or compromised passwords, and update the list [Assignment: organization-defined frequency] and when organizational passwords are suspected to have been compromised.\n[b] Verify that passwords are not found on the list of commonly used, expected, or compromised passwords when users create or update passwords.\n[d] Store passwords in a cryptographically protected form.\n[c] Transmit passwords only over cryptographically protected channels.",
    "discussion": ""
  },
  {
    "id": "03.05.11",
    "familyCode": "05",
    "title": "Authentication Feedback",
    "requirement": "Obscure feedback of authentication information during the authentication process.",
    "discussion": ""
  },
  {
    "id": "03.05.12",
    "familyCode": "05",
    "title": "Authenticator Management",
    "requirement": "[e] Change or refresh authenticators [Assignment: organization-defined frequency] or when the following events occur: [Assignment: organization-defined events].\n[f] Protect authenticator content from unauthorized disclosure and modification.\n[a] Verify the identity of the individual, group, role, service, or device receiving the authenticator as part of the initial authenticator distribution.\n[d] Change default authenticators at first use.\n[c] Establish and implement administrative procedures for initial authenticator distribution; for lost, compromised, or damaged authenticators; and for revoking authenticators.\n[b] Establish initial authenticator content for any authenticators issued by the organization.",
    "discussion": ""
  },
  {
    "id": "03.06.01",
    "familyCode": "06",
    "title": "Incident Handling",
    "requirement": "Implement an incident-handling capability that is consistent with the incident response plan and includes preparation, detection and analysis, containment, eradication, and recovery.",
    "discussion": ""
  },
  {
    "id": "03.06.02",
    "familyCode": "06",
    "title": "Incident Monitoring, Reporting, and Response Assistance",
    "requirement": "[a] Track and document system security incidents.\n[b] Report suspected incidents to the organizational incident response capability within [Assignment: organization-defined time period].\n[d] Provide an incident response support resource that offers advice and assistance to system users on handling and reporting incidents.\n[c] Report incident information to [Assignment: organization-defined authorities].",
    "discussion": ""
  },
  {
    "id": "03.06.03",
    "familyCode": "06",
    "title": "Incident Response Testing",
    "requirement": "Test the effectiveness of the incident response capability [Assignment: organization-defined frequency].",
    "discussion": ""
  },
  {
    "id": "03.06.04",
    "familyCode": "06",
    "title": "Incident Response Training",
    "requirement": "[a] Provide incident response training to system users consistent with assigned roles and responsibilities:\n[01] Within [Assignment: organization-defined time period] of assuming an incident response role or responsibility or acquiring system access,\n[02] When required by system changes, and\n[03] [Assignment: organization-defined frequency] thereafter.\n[b] Review and update incident response training content [Assignment: organization-defined frequency] and following [Assignment: organization-defined events].",
    "discussion": ""
  },
  {
    "id": "03.06.05",
    "familyCode": "06",
    "title": "Incident Response Plan",
    "requirement": "[a] Develop an incident response plan that:\n[01] Provides the organization with a roadmap for implementing its incident response capability,\n[02] Describes the structure and organization of the incident response capability,\n[d] Protect the incident response plan from unauthorized disclosure.\n[c] Update the incident response plan to address system and organizational changes or problems encountered during plan implementation, execution, or testing.\n[b] Distribute copies of the incident response plan to designated incident response personnel (identified by name and/or by role) and organizational elements.\n[06] Designates responsibilities to organizational entities, personnel, or roles.\n[05] Addresses the sharing of incident information, and\n[04] Defines reportable incidents,\n[03] Provides a high-level approach for how the incident response capability fits into the overall organization,",
    "discussion": ""
  },
  {
    "id": "03.07.04",
    "familyCode": "07",
    "title": "Maintenance Tools",
    "requirement": "[c] Prevent the removal of system maintenance equipment containing CUI by verifying that there is no CUI on the equipment, sanitizing or destroying the equipment, or retaining the equipment within the facility.\n[a] Approve, control, and monitor the use of system maintenance tools.\n[b] Check media with diagnostic and test programs for malicious code before it is used in the system.",
    "discussion": ""
  },
  {
    "id": "03.07.05",
    "familyCode": "07",
    "title": "Nonlocal Maintenance",
    "requirement": "[a] Approve and monitor nonlocal maintenance and diagnostic activities.\n[b] Implement multi-factor authentication and replay resistance in the establishment of nonlocal maintenance and diagnostic sessions.\n[c] Terminate session and network connections when nonlocal maintenance is completed.",
    "discussion": ""
  },
  {
    "id": "03.07.06",
    "familyCode": "07",
    "title": "Maintenance Personnel",
    "requirement": "[a] Establish a process for maintenance personnel authorization.\n[d] Designate organizational personnel with required access authorizations and technical competence to supervise the maintenance activities of personnel who do not possess the required access authorizations.\n[c] Verify that non-escorted personnel who perform maintenance on the system possess the required access authorizations.\n[b] Maintain a list of authorized maintenance organizations or personnel.",
    "discussion": ""
  },
  {
    "id": "03.08.01",
    "familyCode": "08",
    "title": "Media Storage",
    "requirement": "Physically control and securely store system media that contain CUI.",
    "discussion": ""
  },
  {
    "id": "03.08.02",
    "familyCode": "08",
    "title": "Media Access",
    "requirement": "Restrict access to CUI on system media to authorized personnel or roles.",
    "discussion": ""
  },
  {
    "id": "03.08.03",
    "familyCode": "08",
    "title": "Media Sanitization",
    "requirement": "Sanitize system media that contain CUI prior to disposal, release out of organizational control, or release for reuse.",
    "discussion": ""
  },
  {
    "id": "03.08.04",
    "familyCode": "08",
    "title": "Media Marking",
    "requirement": "Mark system media that contain CUI to indicate distribution limitations, handling caveats, and applicable CUI markings.",
    "discussion": ""
  },
  {
    "id": "03.08.05",
    "familyCode": "08",
    "title": "Media Transport",
    "requirement": "[c] Document activities associated with the transport of system media that contain CUI.\n[a] Protect and control system media that contain CUI during transport outside of controlled areas.\n[b] Maintain accountability of system media that contain CUI during transport outside of controlled areas.",
    "discussion": ""
  },
  {
    "id": "03.08.07",
    "familyCode": "08",
    "title": "Media Use",
    "requirement": "[a] Restrict or prohibit the use of [Assignment: organization-defined types of system media].\n[b] Prohibit the use of removable system media without an identifiable owner.",
    "discussion": ""
  },
  {
    "id": "03.08.09",
    "familyCode": "08",
    "title": "System Backup – Cryptographic Protection",
    "requirement": "[a] Protect the confidentiality of backup information.\n[b] Implement cryptographic mechanisms to prevent the unauthorized disclosure of CUI at backup storage locations.",
    "discussion": ""
  },
  {
    "id": "03.09.01",
    "familyCode": "09",
    "title": "Personnel Screening",
    "requirement": "[a] Screen individuals prior to authorizing access to the system.\n[b] Rescreen individuals in accordance with [Assignment: organization-defined conditions requiring rescreening].",
    "discussion": ""
  },
  {
    "id": "03.09.02",
    "familyCode": "09",
    "title": "Personnel Termination and Transfer",
    "requirement": "[a] When individual employment is terminated:\n[01] Disable system access within [Assignment: organization-defined time period],\n[02] Terminate or revoke authenticators and credentials associated with the individual, and\n[02] Modify access authorization to correspond with any changes in operational need.\n[b] When individuals are reassigned or transferred to other positions in the organization:\n[01] Review and confirm the ongoing operational need for current logical and physical access authorizations to the system and facility, and\n[03] Retrieve security-related system property.",
    "discussion": ""
  },
  {
    "id": "03.10.01",
    "familyCode": "10",
    "title": "Physical Access Authorizations",
    "requirement": "[a] Develop, approve, and maintain a list of individuals with authorized access to the facility where the system resides.\n[c] Review the facility access list [Assignment: organization-defined frequency].\n[d] Remove individuals from the facility access list when access is no longer required.\n[b] Issue authorization credentials for facility access.",
    "discussion": ""
  },
  {
    "id": "03.10.02",
    "familyCode": "10",
    "title": "Monitoring Physical Access",
    "requirement": "[b] Review physical access logs [Assignment: organization-defined frequency] and upon occurrence of [Assignment: organization-defined events or potential indications of events].\n[a] Monitor physical access to the facility where the system resides to detect and respond to physical security incidents.",
    "discussion": ""
  },
  {
    "id": "03.10.06",
    "familyCode": "10",
    "title": "Alternate Work Site",
    "requirement": "[a] Determine alternate work sites allowed for use by employees.\n[b] Employ the following security requirements at alternate work sites: [Assignment: organization-defined security requirements].",
    "discussion": ""
  },
  {
    "id": "03.10.07",
    "familyCode": "10",
    "title": "Physical Access Control",
    "requirement": "[e] Control physical access to output devices to prevent unauthorized individuals from obtaining access to CUI.\n[d] Secure keys, combinations, and other physical access devices.\n[c] Escort visitors, and control visitor activity.\n[a] Enforce physical access authorizations at entry and exit points to the facility where the system resides by:\n[01] Verifying individual physical access authorizations before granting access to the facility and\n[b] Maintain physical access audit logs for entry or exit points.\n[02] Controlling ingress and egress with physical access control systems, devices, or guards.",
    "discussion": ""
  },
  {
    "id": "03.10.08",
    "familyCode": "10",
    "title": "Access Control for Transmission",
    "requirement": "Control physical access to system distribution and transmission lines within organizational facilities.",
    "discussion": ""
  },
  {
    "id": "03.11.01",
    "familyCode": "11",
    "title": "Risk Assessment",
    "requirement": "[b] Update risk assessments [Assignment: organization-defined frequency].\n[a] Assess the risk (including supply chain risk) of unauthorized disclosure resulting from the processing, storage, or transmission of CUI.",
    "discussion": ""
  },
  {
    "id": "03.11.02",
    "familyCode": "11",
    "title": "Vulnerability Monitoring and Scanning",
    "requirement": "[b] Remediate system vulnerabilities within [Assignment: organization-defined response times].\n[a] Monitor and scan the system for vulnerabilities [Assignment: organization-defined frequency] and when new vulnerabilities affecting the system are identified.\n[c] Update system vulnerabilities to be scanned [Assignment: organization-defined frequency] and when new vulnerabilities are identified and reported.",
    "discussion": ""
  },
  {
    "id": "03.11.04",
    "familyCode": "11",
    "title": "Risk Response",
    "requirement": "Respond to findings from security assessments, monitoring, and audits.",
    "discussion": ""
  },
  {
    "id": "03.12.01",
    "familyCode": "12",
    "title": "Security Assessment",
    "requirement": "Assess the security requirements for the system and its environment of operation [Assignment: organization-defined frequency] to determine if the requirements have been satisfied.",
    "discussion": ""
  },
  {
    "id": "03.12.02",
    "familyCode": "12",
    "title": "Plan of Action and Milestones",
    "requirement": "[03] Continuous monitoring activities.\n[a] Develop a plan of action and milestones for the system:\n[01] To document the planned remediation actions to correct weaknesses or deficiencies noted during security assessments and\n[02] To reduce or eliminate known system vulnerabilities.\n[02] Audits or reviews, and\n[b] Update the existing plan of action and milestones based on the findings from:\n[01] Security assessments,",
    "discussion": ""
  },
  {
    "id": "03.12.03",
    "familyCode": "12",
    "title": "Continuous Monitoring",
    "requirement": "Develop and implement a system-level continuous monitoring strategy that includes ongoing monitoring and security assessments.",
    "discussion": ""
  },
  {
    "id": "03.12.05",
    "familyCode": "12",
    "title": "Information Exchange",
    "requirement": "[b] Document interface characteristics, security requirements, and responsibilities for each system as part of the exchange agreements.\n[c] Review and update the exchange agreements [Assignment: organization-defined frequency].\n[a] Approve and manage the exchange of CUI between the system and other systems using [Selection (one or more): interconnection security agreements; information exchange security agreements; memoranda of understanding or agreement; service-level agreements; user agreements; non-disclosure agreements; other types of agreements].",
    "discussion": ""
  },
  {
    "id": "03.13.01",
    "familyCode": "13",
    "title": "Boundary Protection",
    "requirement": "[a] Monitor and control communications at external managed interfaces to the system and key internal managed interfaces within the system.\n[b] Implement subnetworks for publicly accessible system components that are physically or logically separated from internal networks.\n[c] Connect to external systems only through managed interfaces that consist of boundary protection devices arranged in accordance with an organizational security architecture.",
    "discussion": ""
  },
  {
    "id": "03.13.04",
    "familyCode": "13",
    "title": "Information in Shared System Resources",
    "requirement": "Prevent unauthorized and unintended information transfer via shared system resources.",
    "discussion": ""
  },
  {
    "id": "03.13.06",
    "familyCode": "13",
    "title": "Network Communications – Deny by Default – Allow by Exception",
    "requirement": "Deny network communications traffic by default, and allow network communications traffic by exception.",
    "discussion": ""
  },
  {
    "id": "03.13.08",
    "familyCode": "13",
    "title": "Transmission and Storage Confidentiality",
    "requirement": "Implement cryptographic mechanisms to prevent the unauthorized disclosure of CUI during transmission and while in storage.",
    "discussion": ""
  },
  {
    "id": "03.13.09",
    "familyCode": "13",
    "title": "Network Disconnect",
    "requirement": "Terminate the network connection associated with a communications session at the end of the session or after [Assignment: organization-defined time period] of inactivity.",
    "discussion": ""
  },
  {
    "id": "03.13.10",
    "familyCode": "13",
    "title": "Cryptographic Key Establishment and Management",
    "requirement": "Establish and manage cryptographic keys in the system in accordance with the following key management requirements: [Assignment: organization-defined requirements for key generation, distribution, storage, access, and destruction].",
    "discussion": ""
  },
  {
    "id": "03.13.11",
    "familyCode": "13",
    "title": "Cryptographic Protection",
    "requirement": "Implement the following types of cryptography to protect the confidentiality of CUI: [Assignment: organization-defined types of cryptography].",
    "discussion": ""
  },
  {
    "id": "03.13.12",
    "familyCode": "13",
    "title": "Collaborative Computing Devices and Applications",
    "requirement": "[a] Prohibit the remote activation of collaborative computing devices and applications with the following exceptions: [Assignment: organization-defined exceptions where remote activation is to be allowed].\n[b] Provide an explicit indication of use to users physically present at the devices.",
    "discussion": ""
  },
  {
    "id": "03.13.13",
    "familyCode": "13",
    "title": "Mobile Code",
    "requirement": "[a] Define acceptable mobile code and mobile code technologies.\n[b] Authorize, monitor, and control the use of mobile code.",
    "discussion": ""
  },
  {
    "id": "03.13.15",
    "familyCode": "13",
    "title": "Session Authenticity",
    "requirement": "Protect the authenticity of communications sessions.",
    "discussion": ""
  },
  {
    "id": "03.14.01",
    "familyCode": "14",
    "title": "Flaw Remediation",
    "requirement": "[a] Identify, report, and correct system flaws.\n[b] Install security-relevant software and firmware updates within [Assignment: organization-defined time period] of the release of the updates.",
    "discussion": ""
  },
  {
    "id": "03.14.02",
    "familyCode": "14",
    "title": "Malicious Code Protection",
    "requirement": "[a] Implement malicious code protection mechanisms at system entry and exit points to detect and eradicate malicious code.\n[b] Update malicious code protection mechanisms as new releases are available in accordance with configuration management policies and procedures.\n[c] Configure malicious code protection mechanisms to:\n[01] Perform scans of the system [Assignment: organization-defined frequency] and real-time scans of files from external sources at endpoints or system entry and exit points as the files are downloaded, opened, or executed; and\n[02] Block malicious code, quarantine malicious code, or take other mitigation actions in response to malicious code detection.",
    "discussion": ""
  },
  {
    "id": "03.14.03",
    "familyCode": "14",
    "title": "Security Alerts, Advisories, and Directives",
    "requirement": "[a] Receive system security alerts, advisories, and directives from external organizations on an ongoing basis.\n[b] Generate and disseminate internal system security alerts, advisories, and directives, as necessary.",
    "discussion": ""
  },
  {
    "id": "03.14.06",
    "familyCode": "14",
    "title": "System Monitoring",
    "requirement": "[a] Monitor the system to detect:\n[01] Attacks and indicators of potential attacks and\n[02] Unauthorized connections.\n[c] Monitor inbound and outbound communications traffic to detect unusual or unauthorized activities or conditions.\n[b] Identify unauthorized use of the system.",
    "discussion": ""
  },
  {
    "id": "03.14.08",
    "familyCode": "14",
    "title": "Information Management and Retention",
    "requirement": "Manage and retain CUI within the system and CUI output from the system in accordance with applicable laws, Executive Orders, directives, regulations, policies, standards, guidelines, and operational requirements.",
    "discussion": ""
  },
  {
    "id": "03.15.01",
    "familyCode": "15",
    "title": "Policy and Procedures",
    "requirement": "[a] Develop, document, and disseminate to organizational personnel or roles the policies and procedures needed to satisfy the security requirements for the protection of CUI.\n[b] Review and update policies and procedures [Assignment: organization-defined frequency].",
    "discussion": ""
  },
  {
    "id": "03.15.02",
    "familyCode": "15",
    "title": "System Security Plan",
    "requirement": "[c] Protect the system security plan from unauthorized disclosure.\n[b] Review and update the system security plan [Assignment: organization-defined frequency].\n[08] Includes other relevant information necessary for the protection of CUI.\n[07] Identifies individuals that fulfill system roles and responsibilities; and\n[06] Describes the safeguards in place or planned for meeting the security requirements;\n[05] Provides an overview of the security requirements for the system;\n[04] Describes the operational environment for the system and any dependencies on or connections to other systems or system components;\n[03] Describes specific threats to the system that are of concern to the organization;\n[02] Identifies the information types processed, stored, and transmitted by the system;\n[a] Develop a system security plan that:\n[01] Defines the constituent system components;",
    "discussion": ""
  },
  {
    "id": "03.15.03",
    "familyCode": "15",
    "title": "Rules of Behavior",
    "requirement": "[a] Establish rules that describe the responsibilities and expected behavior for system usage and protecting CUI.\n[b] Provide rules to individuals who require access to the system.\n[d] Review and update the rules of behavior [Assignment: organization-defined frequency].\n[c] Receive a documented acknowledgement from individuals indicating that they have read, understand, and agree to abide by the rules of behavior before authorizing access to CUI and the system.",
    "discussion": ""
  },
  {
    "id": "03.16.01",
    "familyCode": "16",
    "title": "Security Engineering Principles",
    "requirement": "Apply the following systems security engineering principles to the development or modification of the system and system components: [Assignment: organization-defined systems security engineering principles].",
    "discussion": ""
  },
  {
    "id": "03.16.02",
    "familyCode": "16",
    "title": "Unsupported System Components",
    "requirement": "[a] Replace system components when support for the components is no longer available from the developer, vendor, or manufacturer.\n[b] Provide options for risk mitigation or alternative sources for continued support for unsupported components that cannot be replaced.",
    "discussion": ""
  },
  {
    "id": "03.16.03",
    "familyCode": "16",
    "title": "External System Services",
    "requirement": "[a] Require the providers of external system services used for the processing, storage, or transmission of CUI to comply with the following security requirements: [Assignment: organization-defined security requirements].\n[b] Define and document user roles and responsibilities with regard to external system services, including shared responsibilities with external service providers.\n[c] Implement processes, methods, and techniques to monitor security requirement compliance by external service providers on an ongoing basis.",
    "discussion": ""
  },
  {
    "id": "03.17.01",
    "familyCode": "17",
    "title": "Supply Chain Risk Management Plan",
    "requirement": "[a] Develop a plan for managing supply chain risks associated with the research and development, design, manufacturing, acquisition, delivery, integration, operations, maintenance, and disposal of the system, system components, or system services.\n[b] Review and update the supply chain risk management plan [Assignment: organization-defined frequency].\n[c] Protect the supply chain risk management plan from unauthorized disclosure.",
    "discussion": ""
  },
  {
    "id": "03.17.02",
    "familyCode": "17",
    "title": "Acquisition Strategies, Tools, and Methods",
    "requirement": "Develop and implement acquisition strategies, contract tools, and procurement methods to identify, protect against, and mitigate supply chain risks.",
    "discussion": ""
  },
  {
    "id": "03.17.03",
    "familyCode": "17",
    "title": "Supply Chain Requirements and Processes",
    "requirement": "[a] Establish a process for identifying and addressing weaknesses or deficiencies in the supply chain elements and processes.\n[b] Enforce the following security requirements to protect against supply chain risks to the system, system components, or system services and to limit the harm or consequences from supply chain-related events: [Assignment: organization-defined security requirements].",
    "discussion": ""
  }
];
